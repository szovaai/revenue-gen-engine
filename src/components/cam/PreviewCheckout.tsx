import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { useServerFn } from "@tanstack/react-start";
import { useMemo } from "react";
import { createPreviewCheckout } from "@/lib/preview.functions";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";

export default function PreviewCheckout({ token }: { token: string }) {
  const create = useServerFn(createPreviewCheckout);
  const options = useMemo(() => ({
    fetchClientSecret: async () => {
      const r = await create({ data: { token, environment: getStripeEnvironment(), origin: window.location.origin } });
      if ("error" in r) throw new Error(r.error);
      return r.clientSecret;
    },
  }), [create, token]);
  return <div className="text-left bg-white rounded-xl overflow-hidden"><EmbeddedCheckoutProvider stripe={getStripe()} options={options}><EmbeddedCheckout /></EmbeddedCheckoutProvider></div>;
}
