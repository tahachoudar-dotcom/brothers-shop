import React from 'react';

const menuItems = [
  { name: 'النساء', link: '/women' },
  { name: 'الرجال والجنسين', link: '/men' },
  { name: 'النظارات الكوتيك', link: '/eyewear' },
  { name: 'الإكسسوارات', link: '/accessories' },
  { name: 'الأحذية', link: '/footwear' },
  { name: 'صناديق المفاجآت', link: '/mystery-boxes' },
];

const MegaMenu = () => {
  return (
    <div className="absolute top-full left-0 w-full bg-[#141414] text-[#EAEAEA] border-t border-[#2A2A2A] shadow-lg p-6 hidden group-hover:block z-50">
      <div className="grid grid-cols-6 gap-6">
        {menuItems.map((item) => (
          <a key={item.name} href={item.link} className="hover:text-[#9B111E] font-Tajawal">
            {item.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default MegaMenu;
