import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Dashboard() {
  const dataUploadSummary = [
    {
      data: 12,
      title: "Files",
      desc: "Total number of files uploaded.",
    },
    {
      data: 7,
      title: "Folders",
      desc: "Number of folders created.",
    },
    {
      data: `${230.66} MB`,
      title: "Size",
      desc: "Total size of files uploaded.",
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {dataUploadSummary.map((d) => (
          <Card key={d.title}>
            <CardHeader>
              <CardTitle>{d.title}</CardTitle>
              <CardDescription>{d.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <h2 className="text-4xl">{d.data}</h2>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
