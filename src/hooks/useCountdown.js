import { useEffect, useRef, useState } from 'react'

export default function useCountdown(seconds, running, onExpire) {
  const [left, setLeft] = useState(seconds)
  const expireRef = useRef(onExpire)

  useEffect(() => {
    expireRef.current = onExpire
  })

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [running])

  useEffect(() => {
    if (running && left <= 0) expireRef.current()
  }, [running, left])

  return Math.max(left, 0)
}