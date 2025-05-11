// export const dynamicMenu = JSON.parse(localStorage.getItem("menu"))?.map((item) => {
//   return {
//     id: item.id,
//     icon: "icon-home",
//     label: item.name,
//     to: item.path,
//     content: JSON.parse(localStorage.getItem("menu"))
//       .filter((data) => {
//         return data.parentId == item.id;
//       })
//       .map((el) => {
//         return {
//           id: el.id,
//           icon: "icon-home",
//           label: el.name,
//           to: el.path,
//         };
//       }),
//   };

export const dynamicMenu = JSON.parse(localStorage.getItem("menu"))
  ?.map((item) => {
    const content = JSON.parse(localStorage.getItem("menu"))
      .filter((data) => {
        return data.parentId == item.id;
      })
      .map((el) => {
        return {
          id: el.id,
          icon: "icon-home",
          label: el.name,
          to: el.path,
        };
      });

    return {
      id: item.id,
      icon: "icon-home",
      label: item.name,
      to: item.path,
      content: content.length === 0 ? undefined : content,
    };
  })
  .filter((item) => item.content !== undefined);

console.log(dynamicMenu);
const dashboard = {
  id: 11,
  icon: "icon-speedometer",
  label: "داشبورد ",
  to: "/",
};
if (dynamicMenu) {
  dynamicMenu.unshift(dashboard);
}
const metisMenu = [
  //   {
  //     id: "main",
  //     label: "Ticket Managment",
  //   },

  {
    id: 2,
    icon: "icon-pencil",
    label: " گیشه ",
    to: "/",
    content: [
      {
        id: 2000,
        label: "سامانه گیشه",
        to: "/SaleTicket",
      },
      {
        id: 2001,
        label: "ثبت نام ورزشکار",
        to: "/AthletRegistration",
      },
      {
        id: 2002,
        label: "ثبت نام کلاس",
        to: "/AthleteServiceRegistration",
      },
      {
        id: 2003,
        label: "فروش بلیط بدون سانس",
        to: "/PlaceList",
      },
      {
        id: 2004,
        label: "اجاره سالن",
        to: "/PlaceRental",
      },
    ],
  },
  {
    id: 3,
    icon: "icon-pencil",
    label: " گزارشات ",
    to: "/",
    content: [
      {
        id: 3000,
        label: "گزارش ریالی",
        to: "/DailyTransactionReport",
      },
      {
        id: 3001,
        label: "گزارش فروش گیشه",
        to: "/DailySaleReport",
      },
      {
        id: 3002,
        label: "گزارش اجاره سالن",
        to: "/PlaceRentalReport",
      },
    ],
  },
];

export default metisMenu;
