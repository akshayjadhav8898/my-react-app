import Input from "@/component/Input/Input";
import InputRow from "@/component/InputRow/InputRow";
import Modal from "@/component/Modal/Modal";
import VendorMouCom from "@/component/vendorMouCom/VendorMouCom";
import { useState } from "react";
import { MdAdd, MdDelete } from "react-icons/md";

function VendorMou({ record }) {
  return (
    <div>
      <VendorMouCom record={record} />
    </div>
  );
}

export default VendorMou;
