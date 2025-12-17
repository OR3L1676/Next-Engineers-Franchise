import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import type { Product } from "./ProductCard";

type Props = {
  sum: number;
  currency: number;
  product: Product | undefined;
};

const TranzilaIframe = ({ product, sum, currency }: Props) => {
  if (!product) return null;

  console.log({ product });

  //   const formRef = useRef<HTMLFormElement>(null);
  const base_url = import.meta.env.VITE_BASE_URL;
  const base_backend_url = import.meta.env.VITE_BACKEND_URL;
  const tranzila_url = import.meta.env.VITE_TRANZILA_URL;

  console.log({ base_url }, { base_backend_url });

  const inputParams = {
    sum: product?.price * product?.amount,
    currency,
    // contact: "John Doe",
    // company: "Test Company",
    // email: "jondoe@gmai.com",
    // country: "Israel",
    // zip: "123456",
    // address: "123 Main St",
    // city: "Tel Aviv",
    // success_url_address: `${base_url}/success`,
    // fail_url_address: `${base_backend_url}/api/tranzila-authorization/notify`,
    tranmode: "A",
    cred_type: 1,
    notify_url_address: `${base_backend_url}/api/tranzila-authorization/notify`,
    lang: "il",
    // cardType: 3,
  };

  // Submit the form automatically on load
  //   useEffect(() => {
  //     formRef.current?.submit();
  //   }, []);
  //Card number: 4580 0000 0000 0000

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
      }}
    >
      {/* Required Fields */}
      {Object.entries(inputParams).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      {/* Manual submit button in case auto-submit fails */}
      {/* <Button
          type="submit"
          variant="contained"
          className="submit"
          color="primary"
          value="pay"
        >
          Pay Now
        </Button> */}
      {/* </form> */}

      {/* Iframe */}
      <Box sx={{ width: "100%", height: 600, border: "1px solid #ccc" }}>
        <iframe
          id="tranzila-frame"
          name="tranzila"
          style={{ width: "100%", height: "100%", border: "none" }}
        />
      </Box>
    </Box>
  );
};

export default TranzilaIframe;
