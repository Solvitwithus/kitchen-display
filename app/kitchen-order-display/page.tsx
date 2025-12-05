
import React from 'react';
import Menu from '@/components/diekiche/posMenu';
import KitchenStatus from '@/components/diekiche/kitchenStatusUpdate';


function Page() {
  return (
  <div className="min-h-screen overflow-y-auto min-w-min bg-[#F7F5EE]">
  <Menu />
<KitchenStatus/>
</div>

  );
}

export default Page;


