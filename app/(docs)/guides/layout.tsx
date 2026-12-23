/*
 * @Author: zhuima zhuima314@gmail.com
 * @Date: 2023-07-06 13:45:47
 * @LastEditors: zhuima zhuima314@gmail.com
 * @LastEditTime: 2023-08-31 10:31:27
 * @FilePath: /ruankao-website/app/(docs)/guides/layout.tsx
 * @Description:
 *
 * Copyright (c) 2023 by ${git_name_email}, All Rights Reserved.
 */


interface GuidesLayoutProps {
  children: React.ReactNode;
}

export default function GuidesLayout({ children }: GuidesLayoutProps) {
  return <div className="mx-auto max-w-5xl">{children}</div>;
}
