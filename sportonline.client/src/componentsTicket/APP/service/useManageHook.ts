import React, { useEffect } from "react";
import axios from "axios";
import { useRef, useState } from "react";
import { getToken, getUrl, serverResponse } from "./utilitys";
import { toast } from "react-toastify";
const useManageHook = <T>(url: string) => {
  type Response = {
    type: number;
    code: number;
    caption: string;
    message: string;
    result: {
      pageNumber: number;
      pageSize: number;
      totalPages: number;
      totalRecords: number;
      filteredCount: number;
      data: T[] | [];
    };
  };
  const [item, setItem] = useState<T>({} as T);
  const [list, setList] = useState<T[]>([]);
  // const [search, setSearch] = useState({});
  const [search, setSearch] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pageSize, setPageSize] = useState<number>(50);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageNumbers, setPageNumbers] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [validated, setValidated] = useState<boolean>(false);
  const [insertModal, setInsertModal] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement>(null);
  const formIsValid = (): boolean => {
    var form = formRef?.current;
    if (form && form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };
  const showMessage = (type: number, message: string) => {
    if (type == 2) {
      toast.error(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,

        style: { fontFamily: "vazir" },
      });
    } else if (type == 0) {
      toast.success(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,

        style: { fontFamily: "vazir" },
      });
    } else {
      toast.warning(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,

        pauseOnHover: true,
        draggable: true,
        progress: undefined,

        style: { fontFamily: "vazir" },
      });
    }
  };
  const getSearch = () => {
    var result = "";
    Object.keys(search).map((key) => {
      if (search[key] !== undefined && search[key] !== "")
        result += key + "=" + search[key] + "&";
    });
    return result;
  };

  const showList = async (pageNumber?: number, size?: number) => {
    let predicate = getSearch();
    if (pageNumber == pageNumbers.at(-1)) {
      pageNumbers.push(pageNumbers.at(-1) + 1);
    }
    const smallestValue = Math.min(...pageNumbers);
    if (pageNumbers.length > 5) {
      pageNumbers.shift();
    }
    if (smallestValue === pageNumber && pageNumber !== 1) {
      const data = pageNumbers
        .map((items) => {
          return items - 1;
        })
        .filter((items) => {
          return items > 0;
        });
      setPageNumbers(data);
    }
    try {
      setIsLoading(true);

      await axios.get<Response>(getUrl(`${url}/list`)).then((res) => {
        if (res.data.type === 0) {
          setList(res.data.result.data);
          setIsLoading(false);
          setPageNo((p) => {
            return pageNumber === undefined ? 1 : pageNumber;
          });
        } else {
          showMessage(res.data.type, res.data.message);
        }
      });
    } catch (error) {
      setIsLoading(false);
    }
  };
  const showDetail = async (id: number) => {
    type Details = {
      type: number;
      code: number;
      caption: string;
      message: string;
      result: T;
    };
    try {
      await axios
        .get<Details>(getUrl(`${url}/Detail/${id}`), {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          if (response.data.type == 0) {
            setItem(response.data.result);
          } else {
            showMessage(response.data.type, response.data.message);
          }
        });
    } catch (error) {
      showMessage(2, error);
    }
  };
  const deleteItem = async (id: number) => {
    try {
      await axios
        .delete<serverResponse>(getUrl(`${url}/Delete/${id}`), {
          headers: { Authorization: getToken() },
        })
        .then((res) => {
          if (res.data.code == 0) {
            showMessage(res.data.type, res.data.message);
          } else {
            showMessage(res.data.type, res.data.message);
          }
        });
    } catch (error) {}
  };
  const updateItem = async (id: number) => {
    if (!formIsValid()) return;
    try {
      await axios
        .put<serverResponse>(getUrl(`${url}/Update`), item, {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          showMessage(response.data.type, response.data.message);
        });
    } catch (error) {}
  };
  const insertItem = async () => {
    if (!formIsValid()) return;
    try {
      await axios
        .post<serverResponse>(getUrl(url), item, {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          if (response.data.type == 0) {
            showList();
            showMessage(response.data.type, response.data.message);
          }
        });
    } catch (error) {}
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setItem((prev) => {
      const temp = { ...prev, [name]: value };
      return temp;
    });
  };
  const handleSelectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setItem((prev) => {
      const temp = { ...prev, [name]: parseInt(value) };
      return temp;
    });
  };
  useEffect(() => {
    showList();
  }, []);
  return {
    list,
    formRef,
    validated,
    showDetail,
    deleteItem,
    updateItem,
    insertItem,
    handleInputChange,
    item,
    setItem,
    isLoading,
    handleSelectChange,
    setInsertModal,
    insertModal,
    pageSize,
    pageNo,
    showList,
    pageNumbers,
    formIsValid,
    setValidated,
  };
};
export default useManageHook;
