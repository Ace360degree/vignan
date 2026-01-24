"use client";

import React from "react";
import { FaFilePdf, FaFileArchive, FaFileCode } from "react-icons/fa";

const DownloadItem = ({ download, onClick }) => {
    const getIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'ZIP':
            case 'RAR':
                return <FaFileArchive className="text-[#8ed3e3]" size={20} />;
            case 'EXE':
            case 'MSI':
                return <FaFileCode className="text-[#8ed3e3]" size={20} />;
            default:
                return <FaFilePdf className="text-[#8ed3e3]" size={20} />;
        }
    };

    return (
        <div
            onClick={() => onClick(download)}
            className="flex items-center justify-between p-4 px-6 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-[#8ed3e3]/30 transition-all duration-300 cursor-pointer group mb-3 shadow-lg backdrop-blur-md"
        >
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#8ed3e3]/10 border border-[#8ed3e3]/20 group-hover:bg-[#8ed3e3]/20 transition-colors">
                    {getIcon(download.file_type)}
                </div>
                <span className="text-white/80 font-medium group-hover:text-[#8ed3e3] transition-colors tracking-wide">
                    {download.name}
                </span>
            </div>

            <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-white/40 group-hover:text-white/60 transition-colors">
                    <span className="font-bold tracking-widest uppercase text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10">
                        {download.file_type || 'PDF'}
                    </span>
                    <span className="text-[11px]">•</span>
                    <span className="text-[11px] tabular-nums">{download.file_size}</span>
                </div>
            </div>
        </div>
    );
};

export default DownloadItem;
