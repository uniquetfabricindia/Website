import WeaveTransition from "@/components/global/WeaveTransition";

export default function Template({ children }: { children: React.ReactNode }) {
    return <WeaveTransition>{children}</WeaveTransition>;
}
