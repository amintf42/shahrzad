import { LocationOn } from "@mui/icons-material";
import { Button, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function GymBig({ title, address, id, type }) {
  const navigate = useNavigate();
  return (
    <div
      className="gym"
      onClick={() => {
        navigate(`/gym/${id}`);
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundImage:
            "url('https://media.shahr.ir/d/2022/05/22/2/33803.jpg')",
          height: "150px",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
      <Chip
        sx={{ mx: 1, mt: 1 }}
        label={
            <p style={{ fontFamily: "IRANSansXFaNum", fontSize: "10px" }}>{type}</p>
        }
      />
      <h3
        style={{
          color: "rgb(60, 60, 60)",
          padding: "5px 15px",
                  fontFamily: "IRANSansXFaNum",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          padding: "5px 15px",
          color: "rgb(60, 60, 60)",
                  fontFamily: "IRANSansXFaNum",
        }}
      >
        <LocationOn sx={{ fontSize: "12px", marginLeft: "5px" }} />
        آدرس: {address}
      </p>
      <div style={{ width: "100%", textAlign: "center", marginTop: "5px" }}>
        <Button
          variant="contained"
          sx={{
            width: "90%",
            borderRadius: "15px",
              fontFamily: "IRANSansXFaNum",
            backgroundColor: "rgb(18, 137, 255)",
          }}
        >
          مشاهده
        </Button>
      </div>
    </div>
  );
}
