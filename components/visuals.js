function Face() {
  return (
    <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of a face inside a detection frame">
      <path d="M62 150c2-26 18-34 38-34s36 8 38 34z" fill="#1f1a3d" />
      <ellipse cx="100" cy="74" rx="27" ry="35" fill="#fff" />
      <path d="M73 70c-3-32 14-42 28-42s30 9 26 42c-5-14-12-20-27-20s-22 6-27 20z" fill="#1f1a3d" />
      <path d="M54 42V20h22M146 42V20h-22M54 102v22h22M146 102v22h-22" fill="none" stroke="#1f1a3d" strokeWidth="4" />
    </svg>
  )
}

function Score() {
  return (
    <div className="score">
      <strong>0.99</strong>
      <span>validation AUC, for both models</span>
    </div>
  )
}

function Bars() {
  return (
    <div className="bars" role="img" aria-label="Sample month from the app: income 2,000, expenses 1,583">
      <span>Income 2,000</span>
      <i style={{ width: '100%', background: '#3f7a4a' }} />
      <span>Expenses 1,583</span>
      <i style={{ width: '79%', background: '#6a55d6' }} />
    </div>
  )
}

function Planes() {
  return (
    <img
      src="/images/similar-planes.webp"
      width="1260"
      height="590"
      alt="One airliner photo and the five most similar photos found"
    />
  )
}

const visuals = { face: Face, score: Score, bars: Bars, planes: Planes }

export default function Visual({ name }) {
  const Picture = visuals[name]
  return (
    <div className={`visual visual-${name}`}>
      <Picture />
    </div>
  )
}
