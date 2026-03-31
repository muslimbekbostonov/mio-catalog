import { Ellipsis, Plus, Search, SquarePen, Trash2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function Catalog({ openModal }) {
  const [unlimited, setUnlimited] = useState(true);
  const [openId, setOpenId] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenId(null);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center py-9 px-5 border-b border-[#EDEDED] shrink-0">
        <h2 className="text-[#0B0B0B] text-[32px] font-semibold">Catalog</h2>
        <button
          onClick={openModal}
          className="flex items-center bg-[#933DFF] text-white py-3.5 px-4 gap-1 rounded-[10px]"
        >
          <Plus size={18} /> Add new category
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-hidden px-5.5">
        {/* Search */}
        <div className="flex items-center gap-2 border border-[#CCCCCC] p-2 my-6 rounded-[10px] w-full max-w-[343px]">
          <Search size={18} className="text-[#757575]" />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-transparent outline-none text-[#757575] text-sm"
          />
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-[#EDEDED] bg-white relative overflow-visible">
          <div className="rounded-2xl overflow-visible">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-sm text-[#757575] font-semibold">
                  <th className="px-3 py-4">Category name</th>
                  <th className="px-3 py-4">Products</th>
                  <th className="px-3 py-4">Visibility</th>
                  <th className="px-3 py-4"></th>
                </tr>
              </thead>

              <tbody>
                {/* ROW 1 */}
                <tr className="text-[#0B0B0B] text-sm border-t border-[#EDEDED]">
                  <td className="px-3 py-5">For dry skins</td>
                  <td className="px-3 py-5">12</td>

                  <td className="px-3 py-5">
                    <div
                      onClick={() => setUnlimited(!unlimited)}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer ${
                        unlimited ? "bg-[#45D16C]" : "bg-[#0000000D]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full transition ${
                          unlimited ? "translate-x-[18px]" : "translate-x-0"
                        }`}
                      />
                    </div>
                  </td>

                  <td className="px-4 py-5 flex justify-end">
                    <div className="relative" ref={dropdownRef}>
                      <Ellipsis
                        className={`p-1 rounded-md cursor-pointer transition-colors duration-200 hover:bg-[#0000000D] ${
                          openId === 1 ? "bg-[#0000000D]" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenId(openId === 1 ? null : 1);
                        }}
                      />

                      <div
                        className={`absolute right-0 top-full mt-2 w-40 flex flex-col rounded-xl shadow-lg p-2 bg-white border border-[#CCCCCC] z-10
                          transition-all duration-200 origin-top-right
                          ${
                            openId === 1
                              ? "opacity-100 scale-100 pointer-events-auto"
                              : "opacity-0 scale-95 pointer-events-none"
                          }`}
                      >
                        <button
                          onClick={() => {
                            setOpenId(null);
                          }}
                          className="flex items-center gap-2 text-[#0B0B0B] text-sm px-2 py-1.5 rounded-lg hover:bg-[#F0F0F0] w-full"
                        >
                          <SquarePen size={16} /> Edit
                        </button>

                        <button
                          onClick={() => {
                            setOpenId(null);
                          }}
                          className="flex items-center gap-2 text-[#E73C50] text-sm px-2 py-1.5 rounded-lg hover:bg-[#F0F0F0] w-full"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* ROW 2 */}
                <tr className="text-[#0B0B0B] text-sm border-t border-[#EDEDED]">
                  <td className="px-3 py-5">For oily skin</td>
                  <td className="px-3 py-5">8</td>

                  <td className="px-3 py-5">
                    <div
                      onClick={() => setUnlimited(!unlimited)}
                      className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer ${
                        unlimited ? "bg-[#45D16C]" : "bg-[#0000000D]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full transition ${
                          unlimited ? "translate-x-[18px]" : "translate-x-0"
                        }`}
                      />
                    </div>
                  </td>

                  <td className="px-4 py-5 flex justify-end">
                    <div className="relative" ref={dropdownRef}>
                      <Ellipsis
                        className={`p-1 rounded-md cursor-pointer transition-colors duration-200 hover:bg-[#0000000D] ${
                          openId === 2 ? "bg-[#0000000D]" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenId(openId === 2 ? null : 2);
                        }}
                      />

                      <div
                        className={`absolute right-0 top-full mt-2 w-40 flex flex-col rounded-xl shadow-lg p-2 bg-white border border-[#CCCCCC] z-10
                          transition-all duration-200 origin-top-right
                          ${
                            openId === 2
                              ? "opacity-100 scale-100 pointer-events-auto"
                              : "opacity-0 scale-95 pointer-events-none"
                          }`}
                      >
                        <button
                          onClick={() => {
                            setOpenId(null);
                          }}
                          className="flex items-center gap-2 text-[#0B0B0B] text-sm px-2 py-1.5 rounded-lg hover:bg-[#F0F0F0] w-full"
                        >
                          <SquarePen size={16} /> Edit
                        </button>

                        <button
                          onClick={() => {
                            setOpenId(null);
                          }}
                          className="flex items-center gap-2 text-[#E73C50] text-sm px-2 py-1.5 rounded-lg hover:bg-[#F0F0F0] w-full"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
