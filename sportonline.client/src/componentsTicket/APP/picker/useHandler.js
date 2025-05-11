import React, { useEffect } from "react";
import axios from "axios";
import { useRef, useState } from "react";
import { getToken, getUrl } from "../service/utilitys";
import { toast } from "react-toastify";
const useHandler = (url, parentId) => {
  const [item, setItem] = useState({});
  const [list, setList] = useState([]);
  const [search, setSearch] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [pageSize, setPageSize] = useState(50);
  const [pageNo, setPageNo] = useState(1);
  const [pageNumbers, setPageNumbers] = useState([1, 2, 3, 4, 5, 6]);
  const [validated, setValidated] = useState(false);
  const [insertModal, setInsertModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const formRef = useRef(null);
  const formIsValid = () => {
    var form = formRef?.current;
    if (form.checkValidity() === false) {
      setValidated(true);
      return false;
    }
    return true;
  };
  const showMessage = (type, message) => {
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
      if (search[key] !== undefined && search[key] !== "") result += key + "=" + search[key] + "&";
    });
    return result;
  };

  const showList = async (pageNumber, size) => {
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

      await axios.get(getUrl(`${url}/list${parentId ? `?parentId=${parentId}` : ``}`), {
        headers: { Authorization: getToken() },
      }).then((res) => {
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
  const showDetail = async (id) => {
    try {
      await axios
        .get(getUrl(`${url}/Detail/${id}${parentId ? `?parentId=${parentId}` : ``}`), {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          if (response.data.type == 0) {
            setItem(response.data.result);
            setEditMode(true);
            setShowModal(true);
          } else {
            showMessage(response.data.type, response.data.message);
          }
        });
    } catch (error) {
      showMessage(2, error);
    }
  };
  const deleteItem = async (id) => {
    try {
      await axios
        .delete(getUrl(`${url}/Delete/${id}`), {
          headers: { Authorization: getToken() },
        })
        .then((res) => {
          if (res.data.code == 0) {
            showMessage(res.data.type, res.data.message);
          } else {
            showMessage(res.data.type, res.data.message);
          }
        });
    } catch (error) {
    }
  };
  const updateItem = async () => {
    if (!formIsValid()) return;
    try {
      await axios
        .put(getUrl(`${url}/Update`), item, {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          showMessage(response.data.type, response.data.message);
        });
    } catch (error) { }
  };
  const insertItem = async () => {
    if (!formIsValid()) return;
    try {
      await axios
        .post(getUrl(`${url}/Insert/${parentId ? `?parentId=${parentId}` : ``}`), item, {
          headers: { Authorization: getToken() },
        })
        .then((response) => {
          if (response.data.type == 0) {
            showList();
            showMessage(response.data.type, response.data.message);
          }
        });
    } catch (error) { }
  };
  const handleInputChange = (e) => {
    const { value, name } = e.target;
    setItem((prev) => {
      const temp = { ...prev, [name]: value };
      return temp;
    });
  };
  const handleSelectChange = (e) => {
    const { value, name } = e.target;
    setItem((prev) => {
      const temp = { ...prev, [name]: parseInt(value) };
      return temp;
    });
  };
  const handlePickerChange = (name, value) => {
    setItem((prev) => {
      const temp = { ...prev, [name]: parseInt(value) };
      return temp;
    });
  };
  useEffect(() => {
    showList();
  }, [parentId]);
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
    showMessage,
    pageNo,
    showList,
    pageNumbers,
    formIsValid,
    setValidated,
    setShowModal,
    showModal,
    setEditMode,
    editMode,
    handlePickerChange,
  };
};
export default useHandler;
