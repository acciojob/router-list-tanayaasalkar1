
import React from "react";
import { useParams } from "react-router-dom";

function ItemDetail() {

  const { id } = useParams();

  const items = [
    {
      id: 1,
      name: "Item 1",
      description: "Description for Item 1"
    },
    {
      id: 2,
      name: "Item 2",
      description: "Description for Item 2"
    },
    {
      id: 3,
      name: "Item 3",
      description: "Description for Item 3"
    }
  ];

  const selectedItem = items.find(
    (item) => item.id === Number(id)
  );

  if (!selectedItem) {
    return <h1>Item Not Found</h1>;
  }

  return (
    <div>
      <h1>{selectedItem.name}</h1>
      <p>{selectedItem.description}</p>
    </div>
  );
}

export default ItemDetail;
