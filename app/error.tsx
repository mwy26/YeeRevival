'use client'

import { useEffect } from 'react'
import { Button } from '@/lib/components/ui/button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">문제가 발생했습니다!</h2>
        <p className="text-gray-600 mb-8">
          예상치 못한 오류가 발생했습니다. 다시 시도해 주세요.
        </p>
        <Button onClick={reset}>
          다시 시도
        </Button>
      </div>
    </div>
  )
}