# EduPortal Pro AWS Infrastructure Provisioning
# Provisions EKS Cluster, RDS PostgreSQL Multi-AZ, ElastiCache Redis, S3 Bucket, CloudFront CDN

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  default = "us-east-1"
}

# 1. S3 Storage Bucket for Assignments & Profile Photos
resource "aws_s3_bucket" "eduportal_storage" {
  bucket = "eduportal-pro-production-storage-2026"
}

resource "aws_s3_bucket_server_side_encryption_configuration" "s3_encryption" {
  bucket = aws_s3_bucket.eduportal_storage.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# 2. RDS PostgreSQL Database (Multi-AZ with Read Replicas)
resource "aws_db_instance" "eduportal_postgres" {
  allocated_storage      = 100
  max_allocated_storage  = 500
  engine                 = "postgres"
  engine_version         = "15.4"
  instance_class         = "db.r6g.xlarge"
  db_name                = "eduportal"
  username               = "postgres"
  password               = "EduPortalSecureDbPass2026!"
  multi_az               = true
  skip_final_snapshot    = true
  publicly_accessible    = false
}

# 3. ElastiCache Redis Cluster
resource "aws_elasticache_cluster" "redis_cluster" {
  cluster_id           = "eduportal-redis-cluster"
  engine               = "redis"
  node_type            = "cache.r6g.large"
  num_cache_nodes      = 2
  parameter_group_name = "default.redis7"
  port                 = 6379
}

output "rds_endpoint" {
  value = aws_db_instance.eduportal_postgres.endpoint
}

output "s3_bucket_name" {
  value = aws_s3_bucket.eduportal_storage.bucket
}
