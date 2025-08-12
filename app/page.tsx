import { Button } from '@/lib/components/ui/button'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          YeeRevival에 오신 것을 환영합니다!
        </h1>
        
        <div className="text-center">
          <p className="text-lg mb-8">
            Next.js 15, TypeScript, Tailwind CSS, ShadCN UI, Supabase를 활용한 
            현대적인 웹 애플리케이션입니다.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Button variant="default">
              시작하기
            </Button>
            <Button variant="outline">
              더 알아보기
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold mb-3">⚡ 빠른 성능</h3>
            <p className="text-gray-600">
              Next.js 15와 App Router를 활용한 최적화된 성능
            </p>
          </div>
          
          <div className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold mb-3">🎨 모던 UI</h3>
            <p className="text-gray-600">
              Tailwind CSS와 ShadCN UI로 구성된 아름다운 인터페이스
            </p>
          </div>
          
          <div className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold mb-3">🔐 안전한 인증</h3>
            <p className="text-gray-600">
              Supabase를 활용한 강력하고 안전한 사용자 인증
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}