export default function Store() {
  return (
    <div className="flex flex-wrap gap-10 mx-[150px] ">
      <Description image="/computer.png" name={"Computer"} price={10} />
      <Description image="/banana.png" name={"banana"} price={20} />
      <Description image="/car.png" name={"car"} price={30} />
      <Description image="/book.png" name={"book"} price={5} />
    </div>
  );
}
type descriptionprops = {
  image: string;
  name: string;
  price: number;
};

function Description({ image, name, price }: descriptionprops) {
  return (
    <div className="flex flex-col  min-w-[300px] shadow-md py-5 ">
      <img src={image} className="w-[300px] h-[300px]" />
      <div className="flex justify-between">
        <h3>{name}</h3>
        <h3>{price}</h3>
      </div>
    </div>
  );
}
