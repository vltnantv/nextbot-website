// NextBot mark as inline SVG with separate paths, so the intro can animate them one by one:
//   ring   the open circle (filled shape; drawn through a stroked mask with stroke-dashoffset)
//   arrow  the arrow that breaks out through the opening
// Same geometry as public/logo-mark.svg (one path with two sub-paths there), split in two here.

const RING =
  'M209,439C191,438 171,433 155,428C138,422 112,408 113,406C113,404 138,374 138,374C139,374 143,376 148,378C160,384 178,390 191,392C207,395 245,395 261,392C325,379 375,337 395,277C405,248 406,212 398,181C382,112 328,60 259,45C242,41 208,41 193,44C119,59 63,115 48,189C45,202 45,232 48,247C50,259 55,275 59,283C63,291 63,290 59,292C48,297 34,297 27,292C11,283 1,235 6,193C11,147 32,105 66,70C150,-12 279,-17 369,60C477,153 467,327 350,405C310,431 256,445 209,439Z'

const ARROW =
  'M89,396C61,375 38,348 22,318C17,307 17,307 27,307C49,307 94,290 133,268C153,256 197,227 197,225C197,224 180,216 159,206C111,183 112,184 112,180C112,178 112,176 114,175C116,174 193,148 295,114C345,98 343,97 331,137C326,152 314,192 304,227C293,261 282,296 280,306C270,337 268,335 235,276C229,265 223,255 223,255C223,254 221,255 220,257C219,258 214,265 208,271C177,308 106,393 102,398C98,403 97,403 89,396Z'

// centre line of the ring (centre about 225,221, radius 198), starting in the opening (lower left)
// and going clockwise almost all the way round, so the ring is drawn from one end to the other
const RING_TRACE = 'M71.1,345.6 A198,198 0 0 1 378.9,96.4 A198,198 0 0 1 75.6,350.9'

export function Logo({ size = 34, drawId, className }: { size?: number; drawId?: string; className?: string }) {
  return (
    <svg viewBox="-18 -16 486 486" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      {drawId && (
        <defs>
          <mask id={drawId} maskUnits="userSpaceOnUse" x="-18" y="-16" width="486" height="486">
            {/* dashoffset 0 = whole ring visible: that is how it renders without JavaScript */}
            <path d={RING_TRACE} fill="none" stroke="#fff" strokeWidth="80" pathLength={1} strokeDasharray="1 1" data-logo-trace="" />
          </mask>
        </defs>
      )}
      <g transform="translate(0,2)" fill="currentColor">
        <path d={RING} mask={drawId ? `url(#${drawId})` : undefined} data-logo-ring="" />
        <path d={ARROW} data-logo-arrow="" />
      </g>
    </svg>
  )
}
