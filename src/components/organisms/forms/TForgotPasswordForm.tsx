import { TamsButton, TamsTextInput } from '#/components'
import type { ForgotPasswordSchemaType } from '#/lib'
import {
  useAuth,
  useTamsForm,
  forgotPasswordFormInitials,
  ForgotPasswordSchema,
} from '#/lib'
import { Paper, Stepper } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { AtIcon } from '@phosphor-icons/react'

const TForgotPasswordForm = () => {
  const { active, setActive, loading, handleForgotPassword } = useAuth()

  const form = useTamsForm<ForgotPasswordSchemaType>({
    schema: ForgotPasswordSchema,
    defaultValues: forgotPasswordFormInitials,
  })

  const handleError = (errors: typeof form.errors) => {
    if (errors.company_id) {
      notifications.show({
        title: 'Form Validation Error',
        message: JSON.stringify(errors),
        color: 'red',
      })
    }
  }

  return (
    <Paper radius="lg" p="xl" withBorder>
      <form
        className="space-y-3"
        onSubmit={form.onSubmit(
          async (values) =>
            await handleForgotPassword(
              values as unknown as ForgotPasswordSchemaType,
            ),
          handleError,
        )}
      >
        <Stepper
          size="sm"
          active={active - 1}
          onStepClick={setActive}
          allowNextStepsSelect={false}
        >
          <Stepper.Step label="Step 1" description="Enter your email">
            <h1 className="text-3xl font-bold text-center mt-3 mb-4">
              Forgot Password
            </h1>
            <p className="text-sm mb-6 text-center">
              Please enter your registered email address and we will get back to
              you with the reset password link
            </p>
            <div>
              <TamsTextInput
                key={form.key('email')}
                {...form.getInputProps('email')}
                placeholder="Email Address"
                leftSection={<AtIcon />}
              />
            </div>
          </Stepper.Step>
          <Stepper.Completed>
            <div>
              <img
                src="/images/svg/email-sent.svg"
                alt="Success"
                className="mx-auto block w-50"
              />
              <p className="text-center mt-4 font-semibold text-lg italic">
                Check your email for the reset password link.
              </p>
            </div>
          </Stepper.Completed>
        </Stepper>
        {active === 1 && (
          <TamsButton type="submit" fullWidth size="md" loading={loading}>
            Get Reset Link
          </TamsButton>
        )}
      </form>
    </Paper>
  )
}

export default TForgotPasswordForm
