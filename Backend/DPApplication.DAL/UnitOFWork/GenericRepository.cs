//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Linq.Expressions;
//using System.Text;
//using System.Threading.Tasks;
//using DPApplication.DAL.Data;
//using Microsoft.AspNetCore.Identity;
//using Microsoft.EntityFrameworkCore;
//using Microsoft.EntityFrameworkCore.Storage;

//namespace DPApplication.DAL.UnitOFWork
//{
//    public class GenericRepository<T> : IGenericRepository<T> where T : class
//    {
//        protected readonly DbContext _context;
//        protected readonly DbSet<T> _dbSet;

//        public GenericRepository(DbContext context)
//        {
//            _context = context;
//            _dbSet = context.Set<T>();
//        }

//        public async Task<IEnumerable<T>> GetAllAsync()
//        {
//            return await _dbSet.AsNoTracking().ToListAsync();
//        }

//        public async Task<T?> GetByIdAsync(object id)
//        {
//            return await _dbSet.FindAsync(id);
//        }

//        public async Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate)
//        {
//            return await _dbSet.Where(predicate).AsNoTracking().ToListAsync();
//        }

//        public async Task AddAsync(T entity)
//        {
//            await _dbSet.AddAsync(entity);
//        }

//        public void Update(T entity)
//        {
//            _dbSet.Update(entity);
//        }

//        public void Delete(T entity)
//        {
//            _dbSet.Remove(entity);
//        }

//        public async Task<bool> ExistsAsync(object id)
//        {
//            return await _dbSet.FindAsync(id) != null;
//        }

//        public async Task<int> SaveChangesAsync()
//        {
//            return await _context.SaveChangesAsync();
//        }

//        public async Task<T?> GetAsync(Expression<Func<T, bool>> predicate)
//        {
//            return await _dbSet.AsNoTracking().FirstOrDefaultAsync(predicate);
//        }
//    }
//}

using System.Linq.Expressions;
using DPApplication.DAL.Data;
using Microsoft.EntityFrameworkCore;

namespace DPApplication.DAL.UnitOFWork
{
    public class GenericRepository<T> : IGenericRepository<T> where T : class
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public GenericRepository(AppDbContext context)
        {
            _context = context;
            _dbSet = context.Set<T>();
        }

        public async Task<IEnumerable<T>> GetAllAsync()
            => await _dbSet.AsNoTracking().ToListAsync();

        public async Task<T?> GetByIdAsync(object id)
            => await _dbSet.FindAsync(id);

        public async Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate)
            => await _dbSet.Where(predicate).AsNoTracking().ToListAsync();

        public async Task AddAsync(T entity)
            => await _dbSet.AddAsync(entity);

        public void Update(T entity)
            => _dbSet.Update(entity);

        public void Delete(T entity)
            => _dbSet.Remove(entity);

        public async Task<bool> ExistsAsync(object id)
            => await _dbSet.FindAsync(id) != null;

        public async Task<int> SaveChangesAsync()
            => await _context.SaveChangesAsync();

        public async Task<T?> GetAsync(Expression<Func<T, bool>> predicate)
            => await _dbSet.AsNoTracking().FirstOrDefaultAsync(predicate);

        public async Task<IEnumerable<T>> GetAllAsyncGen2(
    Expression<Func<T, bool>> filter = null,
    params Expression<Func<T, object>>[] includes)
        {
            IQueryable<T> query = _context.Set<T>();

            if (filter != null)
                query = query.Where(filter);

            if (includes != null)
                foreach (var include in includes)
                    query = query.Include(include);

            return await query.ToListAsync();
        }

    }
}

