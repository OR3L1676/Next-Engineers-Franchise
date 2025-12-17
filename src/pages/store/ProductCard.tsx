import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import NumberSpinner from "../../components/NumberSpinner";

export type Product = {
  id: number;
  header: string;
  subHeader: string;
  desc: string;
  price: number;
  amount: number;
};

type Props = {
  product: Product;
  setOpen: (open: boolean) => void;
  onBuy: (product: Product) => void;
};

const ProductCard = ({ product, setOpen, onBuy }: Props) => {
  const [amount, setAmount] = React.useState(1);
  return (
    <Box
      key={product.id}
      sx={{
        border: "1px solid #ccc",
        p: 2,
        width: "100%",
        height: "450px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        ":hover": {
          boxShadow: 6,
          scale: 1.02,
          transition: "all 0.3s ease-in-out",
        },
      }}
    >
      <Box>
        <Typography
          variant="h5"
          color={"nextColors.green"}
          textAlign={"center"}
          fontWeight={600}
        >
          {product.header}
        </Typography>
        <Typography
          variant="h6"
          color={"nextColors.blue"}
          textAlign={"center"}
          fontWeight={600}
        >
          {product.subHeader}
        </Typography>
        <Typography variant="body1">Price: ${product.price}</Typography>
        <br />
        <Typography variant="body2">{product.desc}</Typography>
      </Box>

      <NumberSpinner onChange={(amount) => setAmount(amount)} />

      <Button
        type="submit"
        size="large"
        variant="contained"
        sx={{
          bgcolor: "nextColors.yellow",
          color: "black",
        }}
        onClick={() => {
          onBuy({ ...product, amount });
          setOpen(true);
        }}
      >
        Buy Now
      </Button>
    </Box>
  );
};

export default ProductCard;
