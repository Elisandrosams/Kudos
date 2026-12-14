import PageHeader from "@/components/PageHeader";
import Shell from "@/components/Shell";
import SignUpForm from "@/components/SignUpForm";

export default function SignUpPage() {
  return (
    <Shell>
      <PageHeader title="Sign up" />
      <SignUpForm />
    </Shell>
  );
}
