import ProductList from "./compornents/ProductList";


const Home = async({searchParams} : {searchParams:Promise<{category:string}>;
}) => {

    const category = (await searchParams).category;
  return (
    <div className="">

      {/*  */}
      <div className="bg-yellow-400 rounded-md my-8">
        <p className="uppercase font-bold text-xl text-center py-4 items-center md:text-2xl lg:text-4xl xl:text-6xl">
          le meilleur des vetements
        </p>
      </div>
      
      <ProductList category={category} params="home"/>
    </div>
  );
}
export default Home 