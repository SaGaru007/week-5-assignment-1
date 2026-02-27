import { NextResponse } from "next/server";

                      // Define Product Type
type Product = {
  id: number;
  name: string;
  price: number;
};

                               // Hardcoded products
let products: Product[] = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 },
];

                                //  GET
export async function GET() {
  return NextResponse.json(
    {
      message: "Products fetched successfully",
      data: products,
    },
    { status: 200 }
  );
}

                                             //  POST
export async function POST(request: Request) {
  const body = await request.json();

                                      //  Add validation HERE
  if (!body.name || !body.price) {
    return NextResponse.json(
      { message: "Name and price are required" },
      { status: 400 }
    );
  }

  const newProduct = {
    id: products.length + 1,
    name: body.name,
    price: body.price,
  };

  products.push(newProduct);

  return NextResponse.json(
    {
      message: "Product added successfully",
      data: newProduct,
    },
    { status: 201 }
  );
}
  

