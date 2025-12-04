import * as React from "react";

const form = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  console.log(id);

  return <h1 className="text-3xl">form {id}</h1>;
};

export default form;
