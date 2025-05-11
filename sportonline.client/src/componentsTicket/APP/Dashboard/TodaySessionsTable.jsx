import React from 'react';
import BootstrapTable from "react-bootstrap-table-next";
import { FaExclamationTriangle } from "react-icons/fa";

const getUniqueTimes = (data) => {
  const times = data.map((item) => item.time);
  return [...new Set(times)];
};

const TodaySessionsTable = ({ result, calendarSource }) => {
  const uniquePlaces = result?.placeIds || [];
  const uniqueTimes = getUniqueTimes(calendarSource);

  const columns = [{ dataField: "time", text: "ساعت شروع", headerAlign: "center", align: "center" }];

  uniquePlaces.forEach((place) => {
    columns.push({
      dataField: `place_${place.id}`,
      text: place.title,
      headerAlign: "center",
      align: "center",
      style: (cell, row) => {
        const slot = calendarSource.find((item) => item.placeId === place.id && item.time === row.time);
        if (slot && (slot.courseType === 8 || slot.courseType === 9)) {
          const remainingPercentage = (slot.remainingCapacity / slot.predictableCapacity) * 100;
          if (remainingPercentage < 30) {
            return { backgroundColor: "rgba(255, 0, 0, 0.1)" };
          }
        }
        return {};
      },
      formatter: (cell, row) => {
        const slot = calendarSource.find((item) => item.placeId === place.id && item.time === row.time);
        return cell;
      }
    });
  });

  const rows = uniqueTimes.map((time) => {
    const row = { time };
    uniquePlaces.forEach((place) => {
      const slots = calendarSource.filter((item) => item.placeId === place.id && item.time === time);
      row[`place_${place.id}`] = slots.length > 0 ?
        <span style={{ color: '#000000' }}>
          {slots.map((slot, index) => (
            <span key={index}>
              {slot.courseTypeTitle + (slot.field ? '\n' + slot.field : '')}
              <br />
              {slot.courseType !== 9 && slot.person !== null && (
                <>
                  {slot.courseType === 115 ? 'بهره بردار :' : slot.courseType === 8 ? 'مربی:' : ''} {slot.person}<br />
                </>
              )}
              {slot.price?.toLocaleString("fa-IR")} ریال<br />
              {slot.courseType === 115 ? 'ظرفیت:' : 'ظرفیت باقی مانده:'} {slot.remainingCapacity?.toLocaleString("fa-IR")}
              {slot.courseType !== 115 && (slot.courseType === 8 || slot.courseType === 9) &&
                ((slot.remainingCapacity / slot.predictableCapacity) * 100 < 30) &&
                <FaExclamationTriangle style={{ color: 'red', marginRight: '5px' }} />
              }<br />
              {slot.courseType === 115 && slot.isUsed === true ? <span style={{ color: 'red' }}>رزرو</span> : ''}
              {index < slots.length - 1 && <hr style={{ margin: '8px 0', borderTop: '1px solid #ddd' }} />}
            </span>
          ))}
        </span> :
        "";
    });
    return row;
  });

  return (
    <div style={{ overflowX: "auto", maxWidth: "100%", border: "1px solid #ddd", borderRadius: "10px" }}>
      <style>
        {`
          .table-header {
            background-color: rgba(0, 123, 255, 0.1) !important;
            font-size: 14px !important;
          }
          .react-bootstrap-table table {
            font-size: 12px !important;
            border-radius: 10px !important;
            overflow: hidden !important;
          }
          .react-bootstrap-table table td, 
          .react-bootstrap-table table th {
            border: 1px solid #ddd !important;
          }
        `}
      </style>
      <BootstrapTable
        keyField="time"
        data={rows}
        columns={columns}
        bordered={true}
        headerClasses="table-header"
        rowClasses="table-row"
        classes="text-black"
      />
    </div>
  );
};

export default TodaySessionsTable; 