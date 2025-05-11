import { Button } from "react-bootstrap";
import BootstrapTable from "react-bootstrap-table-next";
import { generateExcelReport } from "../../../../frameworkTicket/excelUtils";

const DetailsModal = ({ data }) => {
  const columns = [
    {
      dataField: "",
      text: "ردیف",

      headerStyle: {
        textAlign: "center",
        width: "3%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "3%", textAlign: "center" },

      formatter: (cell, row, rowIndex) => {
        return <strong>{rowIndex + 1}</strong>;
      },
    },
    {
      dataField: "contractNumber",
      text: "شماره قرارداد",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "date",
      text: "تاریخ جلسه",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "startTime",
      text: "شروع جلسه",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "finishTime",
      text: "پایان جلسه",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
    },
    {
      dataField: "price",
      text: " مبلغ جلسه (ریال) ",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell?.toLocaleString("fa-IR")}</strong>;
      },
    },
    {
      dataField: "isActive",
      text: "وضعیت ",
      show: true,

      headerStyle: {
        textAlign: "center",
        width: "10%",
        backgroundColor: "#c7e6ff",
      },
      style: { width: "10%", textAlign: "center" },
      formatter: (cell, row, rowIndex) => {
        return <strong>{cell === true ? "فعال" : "غیرفعال"}</strong>;
      },
    },
  ];

  const rowStyle = (row, rowIndex) => {
    return {
      backgroundColor: rowIndex % 2 === 0 ? "#f5f7f9" : "#ffffff",
    };
  };

  return (
    <>
      <div className=" row clearfix">
        <div className="col-lg-12 col-md-6">
          <div className="table-responsive ">
            <BootstrapTable
              striped
              bordered
              classes="table table-reports"
              keyField="id"
              data={data}
              columns={columns}
              rowStyle={rowStyle}
            />
          </div>
        </div>
        {data?.length > 0 && (
          <Button
            className="btn btn-primary m-3"
            onClick={() => {
              const transformedData = data.map((item) => ({
                ...item,
                isActive: item.isActive ? "فعال" : "غیرفعال",
              }));
              const csvHeaders = columns.map((column) => ({
                label: column.text,
                key: column.dataField,
              }));
              generateExcelReport(transformedData, csvHeaders, "PlaceRental");
            }}
          >
            دریافت گزارش اکسل
          </Button>
        )}
      </div>
    </>
  );
};

export default DetailsModal;
