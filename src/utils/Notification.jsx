// import React from "react";
// import { notification } from "antd";
// export default function useNotification() {
//   const [api, contextHolder] = notification.useNotification();

//   const notify = (type, message, description) => {
//     api[type]({
//       message: message || (type === "success" ? "Success" : "Error"),
//       description,
//       showProgress: true,
//       placement: "topRight",
//       pauseOnHover: true,
      
//     });
//   };

//   return { contextHolder, notify };
// }


// import React from "react";
// import { notification } from "antd";
// import { SmileOutlined, FrownOutlined } from "@ant-design/icons";

// export default function useNotification() {
//   const [api, contextHolder] = notification.useNotification();

//   const notify = (type, message, description) => {
//     const isSuccess = type === "success";
//     api.open({
//       message: message || (isSuccess ? "Success" : "Error"),
//       description,
//       icon: isSuccess
//         ? <SmileOutlined style={{ color: "#52c41a" }} />
//         : <FrownOutlined style={{ color: "#ff4d4f" }} />,
//       placement: "topRight",
//       showProgress: true,
//       pauseOnHover: true,
//       // IMPORTANT: set progress color here
//       progress: {
//         strokeColor: isSuccess ? "#52c41a" : "#ff4d4f",
//         strokeWidth: 3,
//         trailColor: "#f0f0f0",
//       },
//       // no borderLeft or extra style here
//     });
//   };

//   return { contextHolder, notify };
// }


import React from "react";
import { notification } from "antd";
import { SmileOutlined, FrownOutlined } from "@ant-design/icons";

export default function useNotification() {
  const [api, contextHolder] = notification.useNotification();

  const notify = (type, message, description) => {
    const isSuccess = type === "success";
    api.open({
      message: message || (isSuccess ? "Success" : "Error"),
      description,
      placement: "topRight",
      showProgress: true,
      pauseOnHover: true,
      icon: isSuccess
        ? <SmileOutlined style={{ color: "#52c41a" }} />
        : <FrownOutlined style={{ color: "#ff4d4f" }} />,
      className: isSuccess ? "notif-success" : "notif-error", 
    });
  };

  return { contextHolder, notify };
}
