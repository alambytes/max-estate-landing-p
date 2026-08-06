"use client"

import { useState, useId, useRef, useEffect, useMemo } from "react"
import { trpc } from "@/trpc/client"
import { useAuth } from "@/context/AuthContext"

const LP_PHONE = "8886589000"
const PROJECT_NAME = "Max Estates 361"

type Step = "CHECKING" | "IDLE" | "OTP_SENT" | "SUBMITTING" | "SUCCESS"

interface LeadFormProps {
    title?: string
    subtitle?: string
}

function pushLeadConversion(formName: string) {
    const browserWindow = window as unknown as {
        dataLayer?: Array<Record<string, unknown>>
    }
    browserWindow.dataLayer = browserWindow.dataLayer || []
    browserWindow.dataLayer.push({
        event: "generate_lead",
        conversion_type: "project_enquiry",
        form_name: formName,
        project_name: PROJECT_NAME,
    })
}

export default function LeadForm({
    title = "Get Price List & Floor Plans",
    subtitle = "Our team connects within 30 minutes.",
}: LeadFormProps) {
    const formId = useId()
    const errorId = `${formId}-error`

    const [nameInput, setName] = useState("")
    const [phoneInput, setPhone] = useState("")
    const [otp, setOtp] = useState("")
    const [error, setError] = useState("")
    const [errorField, setErrorField] = useState<"name" | "phone" | "otp" | "form" | null>(null)
    const [localStep, setLocalStep] = useState<"OTP_SENT" | "SUBMITTING" | "SUCCESS" | null>(null)

    const nameRef = useRef<HTMLInputElement>(null)
    const phoneRef = useRef<HTMLInputElement>(null)
    const otpRef = useRef<HTMLInputElement>(null)

    const utils = trpc.useUtils()
    const { data: meData, isLoading: meLoading } = useAuth()

    const authenticate = trpc.auth.authenticate.useMutation()
    const authenticateVerify = trpc.auth.authenticateVerify.useMutation()
    const createLead = trpc.project.createLead.useMutation()

    const isSendingOtp = authenticate.isPending
    const isVerifying = authenticateVerify.isPending
    const isCreatingLead = createLead.isPending

    // Derive pre-fills from session data — no useEffect needed
    const prefillName = useMemo(() => {
        if (meData?.isLoggedIn && "fname" in meData) {
            return [meData.fname, meData.lname].filter(Boolean).join(" ")
        }
        return ""
    }, [meData])

    const prefillPhone = useMemo(() => {
        if (meData?.isLoggedIn && "fname" in meData) {
            return meData.phone?.replace("+91", "") ?? ""
        }
        return ""
    }, [meData])

    // Use local input if the user has typed, otherwise fall back to session pre-fill
    const name = nameInput || prefillName
    const phone = phoneInput || prefillPhone

    const authStep: Step = meLoading ? "CHECKING" : "IDLE"
    const step: Step = authStep === "CHECKING" ? authStep : (localStep ?? authStep)
    const cleanPhone = phone.replace(/\D/g, "").slice(-10)

    useEffect(() => {
        if (step === "OTP_SENT") otpRef.current?.focus()
    }, [step])

    const handleSubmitLead = async () => {
        setLocalStep("SUBMITTING")
        try {
            await createLead.mutateAsync({
                fname: name,
                phone: `+91${cleanPhone}`,
                url: PROJECT_NAME,
            })
            setLocalStep("SUCCESS")
            pushLeadConversion(title)
        } catch (err: unknown) {
            const errorObj = err as Error
            setError(errorObj.message || "Failed to submit. Please try again.")
            setErrorField("form")
            setLocalStep(null)
        }
    }

    const handleInitialSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setErrorField(null)

        const nameParts = name.trim().split(/\s+/)
        if (nameParts.length < 2 || !nameParts[0] || !nameParts[1]) {
            setError("Please enter your full name (first and last).")
            setErrorField("name")
            nameRef.current?.focus()
            return
        }

        if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
            setError("Please enter a valid 10-digit mobile number.")
            setErrorField("phone")
            phoneRef.current?.focus()
            return
        }

        if (meData?.isLoggedIn) {
            await handleSubmitLead()
        } else {
            try {
                await authenticate.mutateAsync({ phone: `+91${cleanPhone}` })
                setLocalStep("OTP_SENT")
            } catch (err: unknown) {
                const errorObj = err as Error
                setError(errorObj.message || "Failed to send OTP. Please try again.")
                setErrorField("form")
            }
        }
    }

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setErrorField(null)

        const otpNumber = parseInt(otp, 10)
        if (isNaN(otpNumber) || otp.length !== 6) {
            setError("Please enter the 6-digit OTP sent to your number.")
            setErrorField("otp")
            otpRef.current?.focus()
            return
        }

        const nameParts = name.trim().split(/\s+/)
        const fname = nameParts[0] || "New"
        const lname = nameParts.slice(1).join(" ") || undefined

        try {
            await authenticateVerify.mutateAsync({
                phone: `+91${cleanPhone}`,
                otp: otpNumber,
                fname,
                lname,
            })
            await utils.auth.getMe.invalidate()
            await handleSubmitLead()
        } catch (err: unknown) {
            const errorObj = err as Error
            setError(errorObj.message || "Invalid OTP. Please try again.")
            setErrorField("otp")
        }
    }

    const handleResend = async () => {
        setError("")
        setErrorField(null)
        setOtp("")
        try {
            await authenticate.mutateAsync({ phone: `+91${cleanPhone}` })
        } catch {
            setError("Failed to resend OTP. Please try again.")
            setErrorField("otp")
        } finally {
            otpRef.current?.focus()
        }
    }

    // Don't block the form during auth check — only show overlay while actually submitting
    const isLoading = step === "SUBMITTING"

    /* ── Success ──────────────────────────────────────── */
    if (step === "SUCCESS") {
        return (
            <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center gap-5 py-10 text-center"
            >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d71924]">
                    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M5 12l5 5L19 7"
                            stroke="#d71924"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <p className="text-[20px] font-semibold text-gray-900">
                    Thank you, {name.split(" ")[0]}!
                </p>
                <p className="max-w-[300px] text-[14px] leading-[1.75] text-gray-500">
                    Our team will call you within 30 minutes with complete price &amp; floor plan
                    details.
                </p>
                <a
                    href={`https://wa.me/918886589000?text=${encodeURIComponent("Hi, I'm interested in Max Estates 361. Please share the details.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-2 text-[13px] font-medium text-[#25D366] underline underline-offset-2"
                >
                    Or message us on WhatsApp right now
                </a>
            </div>
        )
    }

    /* ── OTP step ─────────────────────────────────────── */
    if (step === "OTP_SENT") {
        return (
            <div className="relative flex flex-col gap-5">
                {isLoading && <LoadingOverlay label="Submitting…" />}

                <div className="mb-1">
                    <label
                        htmlFor={`${formId}-otp`}
                        className="text-[14px] font-semibold text-gray-900"
                    >
                        Enter OTP
                    </label>
                    <p className="mt-1 text-[12px] text-gray-500">
                        Sent to{" "}
                        <span className="font-semibold text-gray-900">+91 {cleanPhone}</span>
                    </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                    <input
                        ref={otpRef}
                        id={`${formId}-otp`}
                        name="otp"
                        type="text"
                        autoComplete="one-time-code"
                        inputMode="numeric"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        placeholder="• • • • • •"
                        required
                        maxLength={6}
                        aria-invalid={errorField === "otp"}
                        aria-describedby={errorField === "otp" ? errorId : undefined}
                        className="border border-gray-200 bg-white px-4 py-4 text-center text-[20px] tracking-[0.5em] text-gray-900 transition-[border-color,box-shadow] outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                    />

                    {error && (
                        <p
                            id={errorId}
                            role="alert"
                            className="text-center text-[12px] text-red-600"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isVerifying || isCreatingLead || otp.length !== 6}
                        className="flex min-h-[52px] w-full cursor-pointer items-center justify-center bg-[#F37A21] px-6 text-[13px] font-bold tracking-[2px] text-white uppercase transition-[background-color,opacity] hover:bg-[#b81520] focus-visible:ring-2 focus-visible:ring-[#d71924] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isVerifying || isCreatingLead ? "Verifying…" : "Confirm & Get Details"}
                    </button>

                    <div className="flex items-center justify-between text-[12px]">
                        <button
                            type="button"
                            onClick={() => {
                                setLocalStep(null)
                                setOtp("")
                                setError("")
                            }}
                            className="cursor-pointer text-gray-500 underline hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            Change number
                        </button>
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={isSendingOtp}
                            className="cursor-pointer text-[#d71924] underline hover:text-[#b81520] focus-visible:ring-2 focus-visible:ring-[#d71924] focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-50"
                        >
                            {isSendingOtp ? "Resending…" : "Resend OTP"}
                        </button>
                    </div>
                </form>
            </div>
        )
    }

    /* ── Idle: main form ──────────────────────────────── */
    return (
        <div className="relative flex flex-col gap-5">
            {isLoading && <LoadingOverlay label="Submitting…" />}

            <div className="mb-1">
                <h2 className="text-[16px] font-semibold text-pretty text-gray-900">{title}</h2>
                <p className="mt-1 text-[12px] leading-[1.6] text-gray-500">{subtitle}</p>
            </div>

            <form onSubmit={handleInitialSubmit} className="flex flex-col gap-4">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor={`${formId}-name`}
                        className="text-[11px] font-bold tracking-[1.5px] text-gray-700 uppercase"
                    >
                        Full Name
                    </label>
                    <input
                        ref={nameRef}
                        id={`${formId}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        autoCapitalize="words"
                        value={nameInput || prefillName}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Rahul Sharma…"
                        required
                        aria-invalid={errorField === "name"}
                        aria-describedby={errorField === "name" ? errorId : undefined}
                        className="border border-gray-200 bg-white px-4 py-3.5 text-[14px] text-gray-900 placeholder-gray-400 transition-[border-color,box-shadow] outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                    />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor={`${formId}-phone`}
                        className="text-[11px] font-bold tracking-[1.5px] text-gray-700 uppercase"
                    >
                        Mobile Number
                    </label>
                    <div className="flex">
                        <span className="flex shrink-0 items-center border border-r-0 border-gray-200 bg-gray-50 px-3 text-[13px] font-medium text-gray-500">
                            +91
                        </span>
                        <input
                            ref={phoneRef}
                            id={`${formId}-phone`}
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="numeric"
                            value={phone.replace(/\D/g, "").slice(-10)}
                            onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                            }
                            placeholder="10-digit mobile number…"
                            required
                            maxLength={10}
                            aria-invalid={errorField === "phone"}
                            aria-describedby={errorField === "phone" ? errorId : undefined}
                            className="min-w-0 flex-1 border border-gray-200 bg-white px-4 py-3.5 text-[14px] text-gray-900 placeholder-gray-400 transition-[border-color,box-shadow] outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
                        />
                    </div>
                </div>

                {error && (
                    <p id={errorId} role="alert" className="text-[12px] text-red-600">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSendingOtp || isCreatingLead}
                    className="mt-1 flex min-h-[52px] w-full cursor-pointer items-center justify-center bg-[#F37A21] px-6 text-[13px] font-bold tracking-[2px] text-white uppercase transition-[background-color,opacity,transform] hover:bg-[#b81520] focus-visible:ring-2 focus-visible:ring-[#d71924] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSendingOtp || isCreatingLead ? "Please wait…" : "Get Price & Floor Plans →"}
                </button>

                <p className="text-center text-[11px] leading-[1.6] text-gray-400">
                    Your details are safe. No spam, ever. See our{" "}
                    <a
                        href="/privacy-policy"
                        className="underline underline-offset-2 hover:text-gray-700 focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:outline-none"
                    >
                        Privacy Policy
                    </a>
                    .
                </p>
            </form>
        </div>
    )
}

function LoadingOverlay({ label }: { label: string }) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/90 backdrop-blur-sm"
        >
            <div
                aria-hidden="true"
                className="h-7 w-7 animate-spin rounded-full border-2 border-[#d71924] border-t-transparent motion-reduce:animate-none"
            />
            <p className="text-[12px] text-gray-500">{label}</p>
        </div>
    )
}
