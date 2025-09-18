import { Col, Skeleton } from 'antd'


export default function Skeletons(){
return (
<div style={{ padding: 24 }}>
<Skeleton active paragraph={{ rows: 4 }} />
<Skeleton.Input active paragraph={{ rows:8 }} />
</div>
)
}