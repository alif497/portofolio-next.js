import { Badge } from "./ui/badge";
import {Card,CardHeader,CardTitle} from "@/components/ui/card";


export default function SkillCard({ nama, level}) {
    return(
        <Card className="border border-gray-400">
            <CardHeader>
                <CardTitle className="text-lg text-primary">{nama}</CardTitle>
                <Badge variant="outline">level:{level}</Badge>
            </CardHeader>
        </Card>
    );
}