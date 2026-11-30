import { TBrand, TForgotPasswordForm } from '#/components'
import { documentHelper } from '#/lib'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)/_pathlessLayout/forgot-password')(
  {
    component: RouteComponent,
    head: () =>
      documentHelper({
        title: 'Forgot Password | Tams',
        content: 'Forgot Password Page',
        name: 'description',
      }),
  },
)

function RouteComponent() {
  return (
    <div className="h-dvh relative py-20 cloud-bg">
      <section className=" max-w-xl mx-auto space-y-4">
        <TBrand />
        <TForgotPasswordForm />
      </section>
    </div>
  )
}
