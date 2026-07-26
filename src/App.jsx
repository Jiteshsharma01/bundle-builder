import { useStore } from './hooks/useStore'
import Builder from './components/Builder'
import ReviewPanel from './components/ReviewPanel'

export default function App() {
  const store = useStore()

  return (
    <div className="min-h-screen bg-white">

      {/* Mobile hero */}
      <div className="block md:hidden lg:hidden px-4 pt-6 pb-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Let's get started!</h1>
      </div>

      <main
        id="main-content"
        className="max-w-[1400px] mx-auto p-0 md:px-3 md:py-4 lg:p-6"
      >
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_400px] lg:items-start gap-0 md:gap-4 lg:gap-6">

          {/* Builder — left */}
          <div className="min-w-0">
            <Builder store={store} />
          </div>

          {/* Review panel — right, sticky + scrollable if panel overflows viewport */}
          <div className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto rounded-xl card-scroll">
            <ReviewPanel store={store} />
          </div>

        </div>
      </main>
    </div>
  )
}
