import Logo from "../../assets/Logo-TodMovie.png";
import "../../components/header/style/logo-header.css";
function LogoHeader() {
  return (
    <div className="logo-wrapper">
      <p className="logo-text">TodMovie</p>
      <img className="logo-header" src={Logo} alt="TodMovie Logo" />
    </div>
  );
}

export default LogoHeader;
