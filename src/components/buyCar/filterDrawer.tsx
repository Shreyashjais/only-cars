"use client";

import { Drawer } from "antd";
import Filters from "./filterSection";
import { IoCloseOutline } from "react-icons/io5";
import { Brand } from "@/utils/interface";

type FiltersDrawerProps = {
  open: boolean;
  onClose: () => void;
  brands: Brand[];
};

export default function FiltersDrawer({ open, onClose , brands}: FiltersDrawerProps) {


  return (
    <Drawer
      placement="left"
      open={open}
      onClose={onClose}
      className="xl:hidden"
      closable={false}
      styles={{
        wrapper: {
          width: 400,
        },
        body: {
          padding: 0,
          overflow: "hidden",
        },
      }}
    >
        <div className="flex justify-end p-2">
        <div className="flex w-fit items-center justify-end  border-2 border-gray-300 p-1 rounded-lg transition-all duration-200 active:scale-95 ">
        <IoCloseOutline
          className="cursor-pointer text-xl justify-end text-gray-400"
          onClick={onClose}
        />
      </div>
        </div>
      

      <div className="h-[calc(100vh-48px)] scrollable-content overflow-y-auto px-4 py-2">
        <Filters brands={brands} />
      </div>
    </Drawer>
  );
}
