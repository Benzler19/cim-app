import { useState, useEffect } from "react";
import ProvinceModel from "../../../models/base/province.model";
import SubDistrictModel from "../../../models/base/subDistrict.model";
import DistrictModel from "../../../models/base/district.model";
import Swal from "sweetalert2";

const provinces = new ProvinceModel();
const dist = new DistrictModel();
const subdist = new SubDistrictModel();

const useCreateLocationHooks = () => {
  const [province, setProvince] = useState([]);
    const [distrinct, setDistrinct] = useState([]);
    const [subdistrinct, setSubdistrinct] = useState([]);

  const [data, setData] = useState({
    province_id: "",
    district_id: "",
    subdistrict_id: ""
  });
  const [loading, setLoading] = useState(true);

  const setvalue = (e) => {
    const { name, value } = e.target;
    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  useEffect(() => {
    provinces.getProvince().then((response) => {
      setProvince(response);
    });
    dist.getDistrict().then((response) => {
        setDistrinct(response);
    })
    subdist.getsubdistrict().then((response) => {
        setSubdistrinct(response);
        setLoading(false)
    })
  }, []);

  return {
    data,
    province,
    distrinct,
    subdistrinct,
    loading,
    setvalue
  };
};

export default useCreateLocationHooks;
