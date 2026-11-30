import { TAuthForm, TBrand } from '#/components'
import { documentHelper } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)/_pathlessLayout/login')({
  component: RouteComponent,
  head: () =>
    documentHelper({
      title: 'Login | Tams',
      content: 'Login Page',
      name: 'Login into your account',
    }),
})

function RouteComponent() {
  return (
    <div className="h-dvh relative py-20 cloud-bg">
      <section className=" max-w-xl mx-auto space-y-4">
        <TBrand />
        <TAuthForm />
      </section>
    </div>
  )
}
