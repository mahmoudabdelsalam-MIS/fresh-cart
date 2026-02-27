import { useQuery } from "@tanstack/react-query";
import axios from "axios";


export default function useReactQuery(API_URL , queryKey) {
const { data, error, isLoading, isError } = useQuery({
    queryKey: [queryKey],
    queryFn: getCategories,
    select : (data)=> data.data.data
  });


  async function getCategories() {
    return axios.get(API_URL);
  }
  return { data, error, isLoading, isError }
}


