import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, ThumbsUp, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface IssueCardProps {
  id: string;
  title: string;
  description: string;
  location: string;
  imageUrl: string;
  upvotes: number;
  status: "open" | "in-progress" | "resolved";
  reportedBy: string;
  reportedAt: string;
  category: string;
  onUpvote?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

const statusColors = {
  "open": "bg-destructive text-destructive-foreground",
  "in-progress": "bg-warning text-warning-foreground", 
  "resolved": "bg-success text-success-foreground"
};

const statusLabels = {
  "open": "Open",
  "in-progress": "In Progress",
  "resolved": "Resolved"
};

export function IssueCard({
  id,
  title,
  description,
  location,
  imageUrl,
  upvotes,
  status,
  reportedBy,
  reportedAt,
  category,
  onUpvote,
  onViewDetails
}: IssueCardProps) {
  return (
    <Card className="overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer"
          onClick={() => onViewDetails?.(id)}>
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
        />
        <Badge 
          className={cn("absolute top-3 right-3", statusColors[status])}
        >
          {statusLabels[status]}
        </Badge>
      </div>
      
      <CardContent className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg leading-tight">{title}</h3>
            <Badge variant="outline" className="text-xs shrink-0">
              {category}
            </Badge>
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{location}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{reportedBy}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{reportedAt}</span>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onUpvote?.(id);
            }}
            className="flex items-center gap-1"
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{upvotes}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}