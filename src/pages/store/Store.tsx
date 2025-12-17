import { Box, Button, Grid, Modal, TextField, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import TranzilaIframe from "./TranzilaIframe";
import PartContainer from "../../components/PartContainer";
import ProductCard, { type Product } from "./ProductCard";

const Store = () => {
  const desc =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore hic vero ut, natus quo in fugiat? Perferendis consequatur velit dicta.";
  const products = [
    {
      id: 1,
      header: "Product 1",
      subHeader: "basic",
      desc: desc,
      price: 10,
      amount: 1,
    },
    {
      id: 2,
      header: "Product 2",
      subHeader: "popular",
      desc: desc,
      price: 20,
      amount: 1,
    },
    {
      id: 3,
      header: "Product 3",
      subHeader: "advance",
      desc: desc,
      price: 30,
      amount: 1,
    },
  ];
  const [open, setOpen] = useState(false);
  const [buyProduct, setBuyProduct] = useState<Product | undefined>(undefined);
  console.log({ buyProduct });
  const tranzila_url = import.meta.env.VITE_TRANZILA_URL;

  return (
    <PartContainer backgroundType="secondary">
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          mx: "auto",
          px: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
        }}
      >
        <form
          id="payment-form"
          action={tranzila_url}
          method="POST"
          target="tranzila"
        >
          <Typography
            textAlign={"right"}
            variant="h3"
            color="nextColors.blue"
            fontWeight={700}
          >
            בחר מסלול
          </Typography>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
            }}
          >
            {products.map((product) => (
              <ProductCard
                product={product}
                setOpen={setOpen}
                onBuy={(product) => setBuyProduct(product)}
              />
            ))}
          </Box>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            aria-labelledby="payment-modal"
          >
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 500,
                height: 700,
                bgcolor: "background.paper",
                borderRadius: 3,
                boxShadow: 24,
                p: 2,
                outline: "none",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography variant="h6" mb={1} textAlign="center">
                תשלום מאובטח
              </Typography>

              <Box sx={{ flex: 1, overflow: "hidden" }}>
                <TranzilaIframe sum={1} currency={1} product={buyProduct} />
              </Box>
            </Box>
          </Modal>
        </form>
      </Box>
    </PartContainer>
  );
};

export default Store;
