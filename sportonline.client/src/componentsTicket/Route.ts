import Dashboard from "./APP/Dashboard/Dashboard";
import SaleTicket from "./APP/SaleTicket/SaleTicket";
import TicketPrint from "./APP/SaleTicket/TicketPrint";
import AthletRegistration from "./APP/Athlete/AthletRegistration";
import AthleteServicePrint from "./APP/AthleteServiceRegistration/AthleteServicePrint";
import AthleteServiceRegistration from "./APP/AthleteServiceRegistration/AthleteServiceRegistration";
import PlaceRental from "./APP/PlaceRentalSale/PlaceRental";
import DailyTransactionReport from "./APP/Reports/DailyTransactionReport";
import DailySaleReport from "./APP/Reports/DailySaleReport";
import PlaceList from "./APP/OpenDatedTicketSale/PlaceList";
import OpenDatedTicketSale from "./APP/OpenDatedTicketSale/OpenDatedTicketSale";
import OpenDatedTicketPrint from "./APP/OpenDatedTicketSale/OpenDatedTicketPrint";
import PlaceRentalPrint from "./APP/PlaceRentalSale/PlaceRentalPrint";
import PlaceRentalReport from "./APP/Reports/PlaceRentalReport/PlaceRentalReport";
import loading from "./APP/Authenticate/loading";

export type RoutesDataTypes = {
  path: string;
  name: string;
  exact: boolean;
  pageTitle: string;
  component: React.ComponentType;
};

const RoutesData: RoutesDataTypes[] = [
  {
    path: "/",
    name: "SaleTicket",
    exact: true,
    pageTitle: "",
    component: Dashboard,
  },
  {
    path: "/SaleTicket",
    name: "SaleTicket",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: SaleTicket,
  },
  {
    path: "/AthletRegistration",
    name: "AthletRegistration",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: AthletRegistration,
  },
  {
    path: "/TicketPrint/:id",
    name: "TicketPrint",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: TicketPrint,
  },
  {
    path: "/AthleteServiceRegistration",
    name: "AthleteServiceRegistration",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: AthleteServiceRegistration,
  },
  {
    path: "/AthleteServicePrint/:id",
    name: "AthleteServicePrint",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: AthleteServicePrint,
  },
  {
    path: "/PlaceRental",
    name: "AthleteServicePrint",
    exact: true,
    pageTitle: "بلیط فروشی آنلاین",
    component: PlaceRental,
  },
  {
    path: "/DailyTransactionReport",
    name: "DailyTransactionReport",
    exact: true,
    pageTitle: "گزارش ریالی",
    component: DailyTransactionReport,
  },
  {
    path: "/DailySaleReport",
    name: "DailySaleReport",
    exact: true,
    pageTitle: "گزارش فروش گیشه",
    component: DailySaleReport,
  },
  {
    path: "/PlaceList",
    name: "PlaceList",
    exact: true,
    pageTitle: "فروش بلیط بدون سانس",
    component: PlaceList,
  },
  {
    path: "/OpenDatedTicketSale/:id",
    name: "OpenDatedTicketSale",
    exact: true,
    pageTitle: "فروش بلیط بدون سانس",
    component: OpenDatedTicketSale,
  },
  {
    path: "OpenDatedTicketPrint/:id",
    name: "OpenDatedTicketPrint",
    exact: true,
    pageTitle: "فروش بلیط بدون سانس",
    component: OpenDatedTicketPrint,
  },
  {
    path: "/PlaceRentalPrint/:id",
    name: "PlaceRentalPrint",
    exact: true,
    pageTitle: "چاپ قرارداد",
    component: PlaceRentalPrint,
  },
  {
    path: "/PlaceRentalReport",
    name: "PlaceRentalReport",
    exact: true,
    pageTitle: "چاپ قرارداد",
    component: PlaceRentalReport,
  },
  {
    path: "/loading",
    name: "loading",
    exact: true,
    pageTitle: "loading",
    component: loading,
  },
];

export default RoutesData;
