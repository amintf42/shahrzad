import { Button } from "react-bootstrap";
import Particle from "../Shared/Particle";
import { Athorization } from "./authService";
import { ToastContainer, toast } from "react-toastify";
import * as solid from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Login = () => {
  return (
    <>
      <Particle />
      <ToastContainer
        draggable
        rtl={false}
        closeOnClick
        pauseOnHover
        theme="colored"
        autoClose={5000}
        pauseOnFocusLoss
        newestOnTop={false}
        position="top-right"
        hideProgressBar={false}
      />
      <div className="auth-main particles_js">
        <div className="auth_div vivify popIn">
          <div className="card" style={{ width: '500px', }}>
            <div className="body">
              <img
                width="190"
                height="150"
                alt="Oculux logo"
                class="img-fluid "
                src={require("../Shared/logoPrint.png")}
              >
              </img>
              <div style={{ fontSize: "22px", color: "black" }} > به سامانه گیشه ورزش شهرداری تهران خوش آمدید.</div>
              <Button
                onClick={async (e) => {
                  await Athorization();
                }}
                variant="success"
                className="my-4 px-4"
                style={{ fontSize: "20px" }}
              >
                <FontAwesomeIcon
                  icon={solid.faUser}
                  className="ml-3 mr-3"
                  style={{ marginLeft: "8px", fontSize: "16px" }}
                />
                ورود
              </Button>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
