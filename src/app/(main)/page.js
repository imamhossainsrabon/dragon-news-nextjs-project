import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import RightSideBar from "@/components/homepage/news/RightSideBar";
import { lightFormat } from "date-fns";
import Image from "next/image";


 const CategoryList = async() =>{
  const res = await fetch("https://openapi.programming-hero.com/api/news/categories")
  const data =  res.json()
  return data
 }
 const CategoryNews = async(category_id) =>{
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`)
  const data =  res.json()
  return data
 }



export default async function  Home() {
  const Category = await CategoryList()
  const categories = Category.data.news_category

  console.log(categories)
  const categoryNewsData = await CategoryNews("03")

  
  console.log(categoryNewsData, "CategoryNewsData")
  

  return (
    <div className="grid grid-cols-12 gap-4 w-full max-w-[1140px] mx-auto">
      <div className="col-span-3 flex flex-col justify-center items-center">
        <LeftSideBar categories={categories} activeId={categories.category_id}/>
      </div>
      <div className="col-span-6 bg-green-400">
        All News
        <div className="space-y-4">
          {
          categoryNewsData.data.map(n => <div className="p-4 rounded-2xl border-2 border-amber-50" key={n._id}>{n.title}</div>)
        }
        </div>
      </div>
      <div className="col-span-3">
        <RightSideBar />
      </div>
    </div>
  );
}
