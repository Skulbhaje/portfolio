import Lab from '@/components/lab';import { PageHeading } from '@/components/ui';export const metadata={title:'Lab'};
export default function Page(){return <><PageHeading title="The Lab" eyebrow="BUILD · TEST · EXPERIMENT" description="A live space for exploring design systems, frontend patterns and interactive components."/><Lab/></>}
