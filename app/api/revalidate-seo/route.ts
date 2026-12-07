import crypto from "crypto"
import { revalidateTag } from "next/cache"
import { type NextRequest, NextResponse } from "next/server"

const MAX_TIMESTAMP_DRIFT_SECONDS = 300

function verifySignature(secret: string, timestamp: string, rawBody: string, headerSignature: string): boolean {
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex")}`
  const expectedBuf = Buffer.from(expected, "utf8")
  const providedBuf = Buffer.from(headerSignature, "utf8")

  if (expectedBuf.length !== providedBuf.length) {
    return false
  }

  return crypto.timingSafeEqual(new Uint8Array(expectedBuf), new Uint8Array(providedBuf))
}

export async function POST(request: NextRequest) {
  const secret = process.env.MYDAILYKIT_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret is not configured" }, { status: 500 })
  }

  const signature = request.headers.get("x-mydailykit-signature") || ""
  const timestamp = request.headers.get("x-mydailykit-timestamp") || ""

  if (!signature || !timestamp) {
    return NextResponse.json({ error: "Missing signature or timestamp header" }, { status: 401 })
  }

  const parsedTimestamp = Number(timestamp)
  const nowSeconds = Math.floor(Date.now() / 1000)
  if (!Number.isFinite(parsedTimestamp) || Math.abs(nowSeconds - parsedTimestamp) > MAX_TIMESTAMP_DRIFT_SECONDS) {
    return NextResponse.json({ error: "Expired or invalid webhook timestamp" }, { status: 401 })
  }

  const rawBody = await request.text()
  if (!verifySignature(secret, timestamp, rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 })
  }

  let payload: { paths?: string[] } = {}
  try {
    payload = JSON.parse(rawBody) as { paths?: string[] }
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 })
  }

  const paths = Array.isArray(payload.paths) ? payload.paths.filter((p) => typeof p === "string" && p.length > 0) : []

  if (paths.length > 0) {
    for (const path of paths) {
      const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`
      revalidateTag(`mydailykit-seo:${normalized}`, "max")
    }
  } else {
    revalidateTag("mydailykit-seo", "max")
  }

  return NextResponse.json({
    revalidated: true,
    tags: paths.length > 0 ? paths.map((p) => `mydailykit-seo:${p}`) : ["mydailykit-seo"],
  })
}
