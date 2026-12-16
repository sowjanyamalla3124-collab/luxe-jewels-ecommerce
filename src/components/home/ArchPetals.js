const PETALS = [
  { x: '4%', size: 16, color: '#e7b7ae', alpha: 0.62, duration: 13, delay: -2, drift: 18, rot: -16, rotEnd: 28, sway: 6, swayTime: 4.2 },
  { x: '12%', size: 22, color: '#e8d3b4', alpha: 0.55, duration: 16, delay: -9, drift: -22, rot: 12, rotEnd: -20, sway: 4, swayTime: 5.4 },
  { x: '21%', size: 14, color: '#f3d4c2', alpha: 0.66, duration: 11, delay: -5, drift: 14, rot: 8, rotEnd: 46, sway: 0, swayTime: 6 },
  { x: '29%', size: 18, color: '#f4e6d4', alpha: 0.8, duration: 14.5, delay: -12, drift: -16, rot: -24, rotEnd: 10, sway: 8, swayTime: 4.8 },
  { x: '38%', size: 13, color: '#e8b7b0', alpha: 0.58, duration: 9, delay: -1, drift: 20, rot: 20, rotEnd: -12, sway: 5, swayTime: 3.8 },
  { x: '46%', size: 20, color: '#f0cfc4', alpha: 0.52, duration: 15, delay: -7, drift: -26, rot: -8, rotEnd: 32, sway: 3, swayTime: 5.6 },
  { x: '54%', size: 15, color: '#ead7bc', alpha: 0.6, duration: 12, delay: -14, drift: 12, rot: 30, rotEnd: 70, sway: 0, swayTime: 7 },
  { x: '63%', size: 14, color: '#f6eee4', alpha: 0.84, duration: 10.5, delay: -4, drift: -18, rot: -30, rotEnd: 6, sway: 7, swayTime: 4.4 },
  { x: '71%', size: 19, color: '#e7b8b0', alpha: 0.56, duration: 16, delay: -11, drift: 24, rot: 6, rotEnd: -28, sway: 5, swayTime: 5.2 },
  { x: '79%', size: 15, color: '#f3d7c6', alpha: 0.64, duration: 8.5, delay: -6, drift: -12, rot: -14, rotEnd: 22, sway: 4, swayTime: 3.6 },
  { x: '87%', size: 21, color: '#efe0c8', alpha: 0.54, duration: 13.5, delay: -15, drift: 16, rot: 18, rotEnd: 54, sway: 0, swayTime: 6.4 },
  { x: '94%', size: 13, color: '#f6eee6', alpha: 0.78, duration: 11.5, delay: -3, drift: -20, rot: -22, rotEnd: 8, sway: 6, swayTime: 4.6 },
]

export default function ArchPetals({ fixed = false }) {
  return (
    <div className={fixed ? 'site-petals' : 'arch-petals'} aria-hidden="true">
      {PETALS.map((petal) => (
        <span
          key={petal.x}
          className="petal-track"
          style={{
            left: petal.x,
            '--size': `${petal.size}px`,
            '--drift': `${petal.drift}px`,
            '--duration': `${petal.duration}s`,
            '--delay': `${petal.delay}s`,
            '--alpha': petal.alpha,
            '--rot': `${petal.rot}deg`,
            '--rot-end': `${petal.rotEnd}deg`,
            '--sway': `${petal.sway}px`,
            '--sway-time': `${petal.swayTime}s`,
            color: petal.color,
          }}
        >
          <svg className="petal" viewBox="0 0 20 32">
            <path
              fill="currentColor"
              d="M10 1.2C14.4 6.8 18.6 12.4 18.3 19.4c-.3 6.4-3.7 11.2-8.3 11.4C5.4 31 1.7 26.2 1.5 19.6 1.3 12.6 5.6 6.8 10 1.2z"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}
