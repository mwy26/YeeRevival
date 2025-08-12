import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h2 className="text-6xl font-bold mb-4">404</h2>
        <h3 className="text-2xl font-semibold mb-4">페이지를 찾을 수 없습니다</h3>
        <p className="text-gray-600 mb-8">
          요청하신 페이지가 존재하지 않거나 이동되었습니다.
        </p>
        <Button asChild>
          <Link href="/">
            홈으로 돌아가기
          </Link>
        </Button>
      </div>
    </div>
  )
}