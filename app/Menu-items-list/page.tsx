
import React from 'react';


import Menu from '@/components/diekiche/posMenu';
import ItemInventory from '@/components/diekiche/iteminventory';
;

function Page() {
  return (
 <div className="min-h-screen overflow-y-auto min-w-min bg-[#F7F5EE]">
  <Menu />
<ItemInventory/>
</div>

  );
}

export default Page;