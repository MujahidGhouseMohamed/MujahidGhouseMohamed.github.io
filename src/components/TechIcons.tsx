import React from 'react';
import {
  Activity,
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  HardDrive,
  Layers,
  Server,
  Workflow,
  Zap,
} from 'lucide-react';

export function getSkillIcon(name: string): React.ReactNode {
  const key = name.toLowerCase();
  const cls = 'h-4 w-4 shrink-0 text-[#ef233c]';

  if (key.includes('python') && !key.includes('pyspark')) {
    return <Code2 className={cls} aria-hidden="true" />;
  }
  if (key.includes('sql') && !key.includes('postgresql') && !key.includes('mysql')) {
    return <Database className={cls} aria-hidden="true" />;
  }
  if (key.includes('pyspark')) {
    return <Zap className={cls} aria-hidden="true" />;
  }
  if (key.includes('databricks') || key.includes('delta')) {
    return <Layers className={cls} aria-hidden="true" />;
  }
  if (key.includes('airflow')) {
    return <Workflow className={cls} aria-hidden="true" />;
  }
  if (key.includes('kafka')) {
    return <Activity className={cls} aria-hidden="true" />;
  }
  if (key.includes('event hub') || key.includes('azure') || key.includes('adls')) {
    return <Cloud className={cls} aria-hidden="true" />;
  }
  if (key.includes('postgresql') || key.includes('mysql')) {
    return <Server className={cls} aria-hidden="true" />;
  }
  if (key.includes('snowflake')) {
    return <HardDrive className={cls} aria-hidden="true" />;
  }
  if (key.includes('yolo') || key.includes('opencv')) {
    return <Eye className={cls} aria-hidden="true" />;
  }
  if (key.includes('fastapi') || key.includes('logistic')) {
    return <Cpu className={cls} aria-hidden="true" />;
  }
  return <BarChart3 className={cls} aria-hidden="true" />;
}
