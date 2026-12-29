export default function Store() {
  return (
    <>
      <Description image="/computer.png" name={"Computer"} price={10} />
      <Description image="/banana.png" name={"banana"} price={20} />
      <Description image="/car.png" name={"car"} price={30} />
      <Description image="/book.png" name={"book"} price={5} />
    </>
  );
}
type descriptionprops = {
  image: string;
  name: string;
  price: number;
};

function Description({ image, name, price }: descriptionprops) {
  return (
    <div>
      <img src="{image} " className="w-48" />
      <h3>{name}</h3>
      <h3>{price}</h3>
    </div>
  );
}
