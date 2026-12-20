import { useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";

import lineup from "@/assets/lineup-cream.webp.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { earlyAccessSchema, submitEarlyAccess } from "@/lib/early-access";
import { FLAVOUR_OPTIONS } from "@/lib/flavours";

import { Eyebrow } from "./Brand";

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = { firstName?: string; email?: string };

const fieldClass =
  "h-12 rounded-none border-input bg-transparent px-4 text-base md:text-base focus-visible:ring-2";

export function EarlyAccess() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [flavour, setFlavour] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  // Guards against a second submit landing before React has disabled the button.
  const inFlight = useRef(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const parsed = earlyAccessSchema.safeParse({ firstName, email, preferredFlavour: flavour });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "firstName" || field === "email") && !next[field]) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setErrors({});
    inFlight.current = true;
    setStatus("submitting");
    try {
      await submitEarlyAccess(parsed.data);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <section id="early-access" className="surface-cream relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <div className="reveal lg:col-span-6">
          <Eyebrow>Early access</Eyebrow>
          <h2 className="headline mt-6 text-[clamp(3.25rem,8.5vw,7.5rem)]">
            Be part of what's <span className="text-primary">next.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl">
            FORGED is coming. Join the early-access list to receive product updates, launch
            announcements and a first look at what's ahead.
          </p>
          <img
            src={lineup.url}
            alt="The four FORGED flavour concepts in the cream colourway"
            width={1335}
            height={923}
            loading="lazy"
            className="mt-12 hidden h-auto w-full max-w-md drop-shadow-[0_24px_24px_rgb(0_0_0/0.28)] lg:block"
          />
        </div>

        <div className="reveal lg:col-span-6 lg:pl-6">
          <div className="surface-dark relative border-t-4 border-primary p-7 shadow-2xl sm:p-10">
            {status === "success" ? (
              <div role="status" className="rise-in flex min-h-[26rem] flex-col justify-center">
                <span className="flex size-14 items-center justify-center bg-primary text-primary-foreground">
                  <Check aria-hidden="true" className="size-7" strokeWidth={2.5} />
                </span>
                <h3 className="headline mt-8 text-5xl sm:text-6xl">You're on the list.</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                  Thanks for your interest in FORGED. Keep an eye on your inbox for updates as we
                  get closer to launch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-labelledby="early-access-form-heading">
                <h3 id="early-access-form-heading" className="headline text-4xl sm:text-5xl">
                  Get on the list.
                </h3>

                <div className="mt-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="first-name" className="eyebrow">
                      First Name
                    </Label>
                    <Input
                      id="first-name"
                      name="first_name"
                      autoComplete="given-name"
                      maxLength={80}
                      required
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        setErrors(({ firstName: _cleared, ...rest }) => rest);
                      }}
                      aria-invalid={errors.firstName ? true : undefined}
                      aria-describedby={errors.firstName ? "first-name-error" : undefined}
                      className={fieldClass}
                    />
                    {errors.firstName ? (
                      <p id="first-name-error" className="text-sm text-destructive">
                        {errors.firstName}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="eyebrow">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={255}
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors(({ email: _cleared, ...rest }) => rest);
                      }}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={fieldClass}
                    />
                    {errors.email ? (
                      <p id="email-error" className="text-sm text-destructive">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="flavour" className="eyebrow">
                      Flavour Preference <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Select value={flavour} onValueChange={setFlavour}>
                      <SelectTrigger id="flavour" className={fieldClass}>
                        <SelectValue placeholder="Choose a flavour" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        {FLAVOUR_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option} className="rounded-none py-2.5 text-base">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {status === "error" ? (
                  <p role="alert" className="mt-6 border border-destructive/60 p-4 text-sm text-destructive">
                    We couldn't add you to the list just now. Please check your connection and try
                    again.
                  </p>
                ) : null}

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  disabled={status === "submitting"}
                  className="mt-8 w-full"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 aria-hidden="true" className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Get Early Access"
                  )}
                </Button>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  By submitting this form, you're signing up to receive FORGED product updates and
                  launch communications by email.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
