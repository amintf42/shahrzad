import axios from "axios";
import { useState, useEffect } from "react";

function useCallApi(url, id) {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const [list, setList] = useState([]);
  const [allData, setAllData] = useState();
  const [sportFields, setSportFields] = useState([]);
  const [assets, setAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const apiCall = () => {
    try {
      setLoading(true);
      axios
        .get(`getcomplex/${url}`, {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("token")) || token,
          },
        })
        .then((response) => {
          setLoading(false);
          console.log(response);
          setList(response.data.resultData.result.complex);
          setAllData(response.data.resultData.result);
        });
    } catch (error) {
      setLoading(false);
    }
  };
  // "https://srv167-apigateway.tehran.ir/ApiContainer.SubSystem.RCL1/api/v1/SportPayment/GetComplexAssets?complexId=100092168"

  const getComplexField = async (gen, id) => {
    try {
      setIsLoading(true);
      setSportFields([]);
      await axios
        .get(`getcomplex/GetComplexField?complexId=${id}&Gender=${gen}`, {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("token")) || token,
          },
        })
        .then((res) => {
          const data = res.data.resultData.result.map((el, index) => {
            return {
              value: el.fieldId,
              label: el.field,
            };
          });
          setSportFields(data);
          setIsLoading(false);

          console.log(res);
        });
    } catch (error) {
      setIsLoading(false);
    }
  };
  const getComplexAssets = async (id) => {
    try {
      await axios
        .get(`getcomplex/GetComplexAssets?id=${id}`, {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("token")) || token,
          },
        })
        .then((res) => {
          console.log(res.data.complex);
          setAssets(res.data.resultData.result.complex);
        });
    } catch (error) {}
  };
  useEffect(() => {
    axios.get("Authenticate/ApiAthorization").then((response) => {
      localStorage.setItem("token", JSON.stringify(response.data.token));
      setToken(response.data.token);
    });
    apiCall();
  }, []);
  console.log(allData);
  return {
    allData,
    list,
    loading,
    getComplexField,
    getComplexAssets,
    sportFields,
    isLoading,
    assets,
  };
}

export default useCallApi;
