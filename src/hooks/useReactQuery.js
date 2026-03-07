import { useQuery } from "@tanstack/react-query";
import axios from "axios";


export default function useReactQuery(API_URL , queryKey) {
const { data, error, isLoading, isError } = useQuery({
    queryKey: [queryKey , API_URL], //انت كنت مخليه معتمد ع الكويري كي بس فا دا معناه ان لما الاسم يبقا ثابت لكن اليور ال يتغير مش هيري فيتش تاني فا انا خليته يعتمد علي اليور ال لما يتغير يباشا اعمل ريفيتش تاني مش لما الاسم بس الي يتغيرعشان صفحه المنتجات كان اسمها ثابت لكن انا كنت بغير الفلتره بس عشان كدا مكنش بيريفيتش
    queryFn: getCategories,//لما احتاج اجيب داتا نفذ الداله دي
    select : (data)=> data.data.data //بدل ما اكتب داتا 3 مرات بكتبها مرا بسس بمقام ال3 فلتره الداتا
  });


  async function getCategories() { //دي الي بتعمل فيتش من الapi
    return axios.get(API_URL);
  }
  return { data, error, isLoading, isError }
}


