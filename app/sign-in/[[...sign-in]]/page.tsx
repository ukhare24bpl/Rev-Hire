import { SignIn } from '@clerk/nextjs'
import Container from '@/components/ui/Container'
export default function Page() {
  return <Container className='my-16 flex justify-center'>
    <SignIn />
  </Container>
}