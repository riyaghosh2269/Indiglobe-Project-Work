import { useEffect, useState } from "react";
import { useForm } from "@tanstack/react-form";
import StepProgress from "../components/StepProgress";

import { useAppContext } from "../context/AppContext";
import { cn } from "../utils/cn";
// import { transcode } from "buffer";

const SelfiePage = () => {
    const { saveSelfie, completedStep, completeStep } = useAppContext();

    const [previewUrl, setPreviewUrl] =
        useState<string | null>(null);
    const [isUploaded, setIsUploaded] = useState(false);
    const [isUploading, setIsUploading] = useState(false);


    const form = useForm({
        defaultValues: {
            selfie: null as File | null,
        },

        onSubmit: async () => {


            if (!isUploaded) {
                return;
            }
            completeStep(1);


            // Next page will be added here
            // in the next step.
        },
    });
    const handleUpload = async (selfie: File) => {
        setIsUploading(true);

        try {
            await new Promise((res, rej) => {
                setTimeout(() => {
                    Math.random() > 0.5
                        ? res("")
                        : rej();
                }, 2000);
            }).then(() => {
                saveSelfie(selfie);
                setIsUploaded(true);
            });
        } catch {
            setIsUploaded(false);
        } finally {
            setIsUploading(false);
        }
    };

    // Clean up preview URL
    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    return (
        <main
            className={cn(
                "flex min-h-screen",
                "items-center justify-center",
                "bg-slate-50",
                "px-4 py-8"
            )}
        >
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    event.stopPropagation();

                    form.handleSubmit();
                }}
                className={cn(
                    "w-full max-w-md",
                    "rounded-3xl",
                    "bg-white",
                    "px-6 py-10",
                    "text-center",
                    "shadow-[0_10px_40px_rgba(0,0,0,0.12)]",
                    "sm:px-10 sm:py-12",
                    "md:max-w-lg"
                )}
            >
                {/* Step Progress */}

                <StepProgress
                    completedStep={completedStep}
                />
                {/* Heading */}

                <h1
                    className={cn(
                        "text-3xl font-bold",
                        "tracking-tight",
                        "text-slate-800",
                        "sm:text-4xl"
                    )}
                >
                    Upload Your Selfie
                </h1>

                {/* Description */}

                <p
                    className={cn(
                        "mt-3",
                        "text-sm text-slate-500",
                        "sm:text-base"
                    )}
                >
                    Please upload a clear selfie before
                    continuing your day.
                </p>

                {/* TanStack Form Field */}

                <form.Field
                    name="selfie"
                    validators={{
                        onChange: ({ value }) => {
                            if (!value) {
                                return "Please upload your selfie";
                            }

                            if (!value.type.startsWith("image/")) {
                                return "Please upload an image file";
                            }

                            return undefined;
                        },
                    }}
                >
                    {(field) => (
                        <>
                            {/* Hidden File Input */}

                            <input
                                id="selfie"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(event) => {
                                    const file =
                                        event.target.files?.[0] ?? null;

                                    if (!file) return

                                    field.handleChange(file);
                                    setIsUploaded(false);

                                    if (previewUrl) {
                                        URL.revokeObjectURL(
                                            previewUrl
                                        );
                                    }

                                    if (file) {
                                        const newPreviewUrl =
                                            URL.createObjectURL(file);

                                        setPreviewUrl(
                                            newPreviewUrl
                                        );
                                    } else {
                                        setPreviewUrl(null);
                                    }
                                }}
                            />

                            {/* Upload Button */}

                            <label
                                htmlFor="selfie"
                                className={cn(
                                    "mx-auto mt-8",
                                    "flex w-fit cursor-pointer",
                                    "items-center justify-center",
                                    "rounded-xl",
                                    "border-2 border-blue-600",
                                    "px-7 py-3",
                                    "font-semibold text-blue-600",
                                    "transition-all duration-200",
                                    "hover:bg-blue-50",
                                    "active:scale-95"
                                )}
                            >
                                {field.state.value
                                    ? "Change Selfie"
                                    : "Upload Selfie"}
                            </label>

                            {/* Error */}

                            {field.state.meta.errors.length >
                                0 && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {String(
                                            field.state.meta.errors[0]
                                        )}
                                    </p>
                                )}
                        </>
                    )}
                </form.Field>

                {/* Preview Section */}

                <div className="mt-8">
                    <h2
                        className={cn(
                            "mb-4",
                            "text-lg font-semibold",
                            "text-slate-700"
                        )}
                    >
                        Selfie Preview
                    </h2>

                    {previewUrl ? (
                        <div className="flex justify-center">
                            <img
                                src={previewUrl}
                                alt="Selfie Preview"
                                className={cn(
                                    "h-52 w-52",
                                    "rounded-2xl",
                                    "object-cover",
                                    "border border-slate-200",
                                    "shadow-md",
                                    "sm:h-60 sm:w-60"
                                )}
                            />
                        </div>

                    ) : (
                        <div
                            className={cn(
                                "mx-auto",
                                "flex h-52 w-full",
                                "max-w-xs",
                                "items-center justify-center",
                                "rounded-2xl",
                                "border-2 border-dashed",
                                "border-slate-300",
                                "bg-slate-50",
                                "text-sm text-slate-400"
                            )}
                        >
                            Your selfie will appear here
                        </div>
                    )}
                </div>
                <form.Subscribe
                    selector={(state) =>
                        [state.values.selfie] as const
                    }
                >
                    {([selfie]) => (
                        <button
                            type="button"
                            disabled={
                                !selfie ||
                                isUploaded ||
                                isUploading
                            }
                            onClick={async () => {
                                if (!selfie) {
                                    return;
                                }

                                await handleUpload(selfie);
                            }}
                            className={cn(
                                "mt-6",
                                "w-full",
                                "rounded-xl",
                                "px-6 py-3.5",
                                "font-semibold",
                                "transition-all duration-200",
                                "sm:text-lg",

                                selfie &&
                                !isUploaded &&
                                !isUploading && [
                                    "bg-emerald-600",
                                    "text-white",
                                    "shadow-md",
                                    "hover:bg-emerald-700",
                                    "hover:shadow-lg",
                                    "active:scale-[0.98]",
                                ],

                                (!selfie ||
                                    isUploaded ||
                                    isUploading) && [
                                    "cursor-not-allowed",
                                    "bg-slate-300",
                                    "text-slate-500",
                                ]
                            )}
                        >
                            {isUploading
                                ? "Please Wait..."
                                : isUploaded
                                    ? "Selfie Uploaded"
                                    : "Upload"}
                        </button>
                    )}
                </form.Subscribe>
                {isUploaded && (
                    <p
                        className={cn(
                            "mt-3",
                            "text-sm font-medium",
                            "text-emerald-600"
                        )}
                    >
                        Selfie uploaded
                        successfully.
                    </p>
                )}

                {/* Next Button */}

                <form.Subscribe
                    selector={(state) =>
                        [state.isSubmitting] as const
                    }
                >
                    {([isSubmitting]) => (
                        <button
                            type="submit"
                            disabled={
                                !isUploaded || isUploading || isSubmitting
                            }
                            className={cn(
                                "mt-8",
                                "w-full",
                                "rounded-xl",
                                "px-6 py-3.5",
                                "font-semibold",
                                "transition-all duration-200",
                                "sm:text-lg",

                                isUploaded &&
                                !isUploading&&
                                !isSubmitting && [
                                    "bg-blue-600",
                                    "text-white",
                                    "shadow-md",
                                    "hover:bg-blue-700",
                                    "hover:shadow-lg",
                                    "active:scale-[0.98]",
                                ],

                                (!isUploaded ||
                                    isUploading || isSubmitting) && [
                                    "cursor-not-allowed",
                                    "bg-slate-300",
                                    "text-slate-500",
                                ]
                            )}
                        >
                            Next
                        </button>
                    )}
                </form.Subscribe>
            </form>
        </main>
    );
};

export default SelfiePage;