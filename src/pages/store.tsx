import { useState } from "react";

export default function Store() {
  const [computerAmount, setComputerAmount] = useState(0);
  const [bananaAmount, setBananaAmount] = useState(0);
  const [carAmount, setCarAmount] = useState(0);
  const [bookAmount, setBookAmount] = useState(0);

  function handleComputerAdd() {
    setComputerAmount((prev) => prev + 1);
    console.log(1);
  }
  function handleComputerdecrease() {
    setComputerAmount((prev) => prev - 1);
  }
  function handleBananaAdd() {
    setBananaAmount((prev) => prev + 1);
  }
  function handleBananaDecrease() {
    setBananaAmount((prev) => prev - 1);
  }
  function handleCarAdd() {
    setCarAmount((prev) => prev + 1);
  }
  function handleCarDecrease() {
    setCarAmount((prev) => prev - 1);
  }
  function handleBookAdd() {
    setBookAmount((prev) => prev + 1);
  }
  function handleBookDecrease() {
    setBookAmount((prev) => prev - 1);
  }

  return (
    <div className="flex flex-wrap gap-10 mx-[150px] ">
      <Description
        image="/computer.png"
        name={"Computer"}
        price={10}
        OnAddToCart={handleComputerAdd}
        onDeleteFromCart={handleCarDecrease}
        amount={computerAmount}
      />
      <Description
        image="/banana.png"
        name={"banana"}
        price={20}
        OnAddToCart={handleBananaAdd}
        onDeleteFromCart={handleBananaDecrease}
        amount={bananaAmount}
      />
      <Description
        image="/car.png"
        name={"car"}
        price={30}
        OnAddToCart={handleCarAdd}
        onDeleteFromCart={handleCarDecrease}
        amount={carAmount}
      />
      <Description
        image="/book.png"
        name={"book"}
        price={5}
        OnAddToCart={handleBookAdd}
        onDeleteFromCart={handleBookDecrease}
        amount={bookAmount}
      />
    </div>
  );
}
type descriptionprops = {
  image: string;
  name: string;
  price: number;
  OnAddToCart: () => void;
  onDeleteFromCart: () => void;
  amount: number;
};

function Description({
  image,
  name,
  price,
  OnAddToCart,
  onDeleteFromCart,
  amount,
}: descriptionprops) {
  return (
    <div className="flex flex-col gap-5 min-w-[300px] shadow-md py-5 bg-white ">
      <img src={image} className="w-[300px] h-[300px]" />
      <div className="flex justify-between">
        <h1 className="font-semibold text-xl">{name}</h1>
        <h3>${price}</h3>
      </div>
      <div className="text-center">
        {amount ? (
          <>
            <button className="px-1 bg-blue-600" onClick={() => OnAddToCart()}>
              +
            </button>
            {amount} "in cart"{" "}
            <button
              onClick={() => onDeleteFromCart}
              className="px-1 bg-blue-600"
            >
              -
            </button>
          </>
        ) : (
          <button
            type="submit"
            className=" w-[260px] bg-blue-600 text-white p-1  cursor-pointer "
            onClick={() => OnAddToCart()}
          >
            +Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
